import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { githubService } from '../services/githubService';

const TimelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [githubData, setGithubData] = useState({
    user: null,
    repos: [],
    organizations: [],
    orgData: null,
    stats: null,
    loading: true,
    error: null
  });
  const [timelineEvents, setTimelineEvents] = useState([]);

  // Static fallback events
  const fallbackEvents = [
    {
      id: 'fallback-1',
      date: '2024',
      title: 'yC-Developers Organization',
      description: 'Founded and leading the yC-Developers organization, fostering collaborative development and innovation.',
      type: 'organization',
      icon: '🏢',
      link: 'https://github.com/yC-Developers/',
      color: 'accent'
    },
    {
      id: 'fallback-2',
      date: '2024',
      title: 'Portfolio Development',
      description: 'Built modern developer portfolio with React 19, Three.js, and advanced animations.',
      type: 'project',
      icon: '🚀',
      link: 'https://github.com/Yackx-tx/',
      color: 'secondary'
    },
    {
      id: 'fallback-3',
      date: '2023-2024',
      title: 'Laravel Expertise',
      description: 'Mastered Laravel framework for building robust web applications with advanced features.',
      type: 'skill',
      icon: '🐘',
      color: 'purple'
    }
  ];

  // Fetch GitHub data
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setGithubData(prev => ({ ...prev, loading: true }));

        // Fetch user and organization data in parallel
        const [userData, orgData] = await Promise.all([
          githubService.getComprehensiveUserData('Yackx-tx'),
          githubService.getComprehensiveOrgData('yC-Developers')
        ]);

        // Parse repository statistics
        const userStats = githubService.parseRepoData(userData.repos);
        const orgStats = githubService.parseRepoData(orgData.repos);

        // Generate timeline events from GitHub data
        const dynamicEvents = githubService.generateTimelineEvents(userData, orgData);

        // Combine with fallback events and remove duplicates
        const allEvents = [...dynamicEvents, ...fallbackEvents];
        const uniqueEvents = allEvents.filter((event, index, self) =>
          index === self.findIndex(e => e.title === event.title)
        );

        setTimelineEvents(uniqueEvents.slice(0, 8)); // Limit to 8 events

        setGithubData({
          user: userData.profile,
          repos: userData.repos,
          organizations: userData.organizations,
          orgData: orgData.organization,
          stats: {
            user: userStats,
            org: orgStats,
            totalRepos: (userData.repos?.length || 0) + (orgData.repos?.length || 0),
            totalStars: userStats.totalStars + orgStats.totalStars
          },
          loading: false,
          error: null
        });
      } catch (error) {
        console.error('Error fetching GitHub data:', error);
        setTimelineEvents(fallbackEvents);
        setGithubData(prev => ({
          ...prev,
          loading: false,
          error: 'Using fallback data'
        }));
      }
    };

    fetchGitHubData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const getEventColor = (color) => {
    switch (color) {
      case 'accent':
        return 'border-accent bg-accent/10 text-accent';
      case 'secondary':
        return 'border-secondary bg-secondary/10 text-secondary';
      case 'purple':
        return 'border-purple-500 bg-purple-500/10 text-purple-400';
      case 'green':
        return 'border-green-500 bg-green-500/10 text-green-400';
      case 'blue':
        return 'border-blue-500 bg-blue-500/10 text-blue-400';
      default:
        return 'border-accent bg-accent/10 text-accent';
    }
  };

  return (
    <section id="timeline" className="py-20 bg-primary/50 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Development <span className="text-accent">Journey</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle max-w-3xl mx-auto">
            A timeline of my growth as a developer, featuring key milestones, projects, and contributions
          </motion.p>
        </motion.div>

        {/* GitHub Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {/* Personal GitHub Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3">👨‍💻</div>
            <h3 className="text-xl font-bold mb-2">Personal Account</h3>
            {githubData.loading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-secondary/30 rounded mb-2"></div>
                <div className="h-4 bg-secondary/30 rounded w-3/4 mx-auto"></div>
              </div>
            ) : githubData.user ? (
              <>
                <p className="text-accent font-semibold">{githubData.user.public_repos || 0} Repositories</p>
                <p className="text-sm text-textPrimary/70">{githubData.user.followers || 0} Followers</p>
                {githubData.stats?.user.totalStars > 0 && (
                  <p className="text-xs text-secondary">⭐ {githubData.stats.user.totalStars} Stars</p>
                )}
              </>
            ) : (
              <p className="text-red-400">Failed to load</p>
            )}
          </motion.div>

          {/* Organization Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3">🏢</div>
            <h3 className="text-xl font-bold mb-2">yC-Developers</h3>
            {githubData.loading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-secondary/30 rounded mb-2"></div>
                <div className="h-4 bg-secondary/30 rounded w-3/4 mx-auto"></div>
              </div>
            ) : githubData.orgData ? (
              <>
                <p className="text-accent font-semibold">{githubData.orgData.public_repos || 0} Projects</p>
                <p className="text-sm text-textPrimary/70">Organization Leader</p>
                {githubData.stats?.org.totalStars > 0 && (
                  <p className="text-xs text-secondary">⭐ {githubData.stats.org.totalStars} Stars</p>
                )}
              </>
            ) : (
              <p className="text-red-400">Failed to load</p>
            )}
          </motion.div>

          {/* Combined Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="text-xl font-bold mb-2">Total Impact</h3>
            {githubData.loading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-secondary/30 rounded mb-2"></div>
                <div className="h-4 bg-secondary/30 rounded w-3/4 mx-auto"></div>
              </div>
            ) : githubData.stats ? (
              <>
                <p className="text-accent font-semibold">{githubData.stats.totalRepos} Total Repos</p>
                <p className="text-sm text-textPrimary/70">⭐ {githubData.stats.totalStars} Total Stars</p>
                {githubData.stats.user.languages.length > 0 && (
                  <p className="text-xs text-secondary">{githubData.stats.user.languages.slice(0, 3).join(', ')}</p>
                )}
              </>
            ) : (
              <p className="text-red-400">No data available</p>
            )}
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-secondary to-accent"></div>

          {/* Timeline events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.id}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:flex-row`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full border-2 ${getEventColor(event.color)} z-10`}>
                  <div className="absolute inset-1 rounded-full bg-current opacity-50"></div>
                </div>

                {/* Event card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}>
                  <motion.div
                    className="card-animated p-6 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    onClick={() => event.link && window.open(event.link, '_blank')}
                  >
                    <div className="flex items-center mb-3">
                      <span className="text-2xl mr-3">{event.icon}</span>
                      <span className={`text-sm px-3 py-1 rounded-full border ${getEventColor(event.color)}`}>
                        {event.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-textPrimary/80">{event.description}</p>
                    {event.link && (
                      <div className="mt-4">
                        <span className="text-accent hover:text-accent/80 text-sm font-medium">
                          View Details →
                        </span>
                      </div>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;

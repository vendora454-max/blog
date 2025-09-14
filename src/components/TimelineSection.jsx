import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { githubService } from '../services/githubService';
import {
  FaSeedling,
  FaTools,
  FaReact,
  FaRocket,
  FaStar,
  FaPalette,
  FaGraduationCap,
  FaClipboardList,
  FaBriefcase,
  FaShoppingCart,
  FaBuilding,
  FaUser,
  FaUsers,
  FaChartBar,
  FaBook,
  FaHandshake,
  FaLightbulb,
  FaChartLine,
  FaExternalLinkAlt,
  FaCode
} from 'react-icons/fa';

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
  const [activePhase, setActivePhase] = useState(null);

  // Development Journey Phases with specific repositories
  const developmentPhases = [
    {
      id: 'early-development',
      title: 'Early Development Phase',
      subtitle: 'Foundational Learning & Exploration',
      period: '2022 - Early 2023',
      description: 'Building foundational skills in web development, focusing on CSS fundamentals and collaborative development practices.',
      icon: FaSeedling,
      color: 'green',
      gradient: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
    },
    {
      id: 'backend-development',
      title: 'Backend Development Phase',
      subtitle: 'Laravel Focus & Server-Side Mastery',
      period: 'Mid 2023 - Late 2023',
      description: 'Deep dive into backend development with Laravel, building robust web applications with CRUD functionality and database management.',
      icon: FaTools,
      color: 'purple',
      gradient: 'from-purple-500/20 to-violet-500/20',
      borderColor: 'border-purple-500/30',
    },
    {
      id: 'frontend-development',
      title: 'Frontend Development Phase',
      subtitle: 'JavaScript & React/Next.js Expertise',
      period: 'Late 2023 - Early 2024',
      description: 'Transitioning to modern frontend development with JavaScript, React, and Next.js, building interactive user interfaces and e-commerce platforms.',
      icon: FaReact,
      color: 'blue',
      gradient: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
    },
    {
      id: 'real-world-application',
      title: 'Real-World Application Phase',
      subtitle: 'Full-Stack & Problem-Solving',
      period: 'Mid 2024 - Present',
      description: 'Applying full-stack skills to solve real-world problems, building comprehensive systems for organizations and businesses.',
      icon: FaRocket,
      color: 'accent',
      gradient: 'from-yellow-500/20 to-orange-500/20',
      borderColor: 'border-yellow-500/30',
    }
  ];

  // What's Next section
  const futureGoals = {
    title: "What's Next?",
    subtitle: 'Future Development Goals',
    description: 'Continuing the journey towards becoming a well-rounded full-stack developer with focus on modern technologies and open-source contributions.',
    icon: FaStar,
    goals: [
      {
        title: 'MERN Stack Mastery',
        description: 'Deep dive into MongoDB, Express.js, React, and Node.js ecosystem',
        icon: FaBook,
        color: 'green'
      },
      {
        title: 'Open Source Contributions',
        description: 'Contributing to meaningful open-source projects and building community presence',
        icon: FaHandshake,
        color: 'blue'
      },
      {
        title: 'Impactful Applications',
        description: 'Building full-stack applications that solve real-world problems and create value',
        icon: FaLightbulb,
        color: 'purple'
      }
    ]
  };

  // Fetch GitHub data
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setGithubData(prev => ({ ...prev, loading: true }));

        // Fetch user and organization data in parallel
        const [userData, orgData] = await Promise.all([
          githubService.getComprehensiveUserData('Yackx-tx'),
          githubService.getComprehensiveOrgData('YC-Developers')
        ]);

        // Parse repository statistics
        const userStats = githubService.parseRepoData(userData.repos);
        const orgStats = githubService.parseRepoData(orgData.repos);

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
        staggerChildren: 0.2,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const phaseVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const getPhaseColor = (color) => {
    switch (color) {
      case 'green':
        return 'border-green-500 bg-green-500/10 text-green-400';
      case 'purple':
        return 'border-purple-500 bg-purple-500/10 text-purple-400';
      case 'blue':
        return 'border-blue-500 bg-blue-500/10 text-blue-400';
      case 'accent':
        return 'border-accent bg-accent/10 text-accent';
      default:
        return 'border-accent bg-accent/10 text-accent';
    }
  };

  const getGoalColor = (color) => {
    switch (color) {
      case 'green':
        return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'blue':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'purple':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
      default:
        return 'text-accent bg-accent/10 border-accent/30';
    }
  };

  return (
    <section id="timeline" className="py-20 bg-primary/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5"></div>

      <div className="section-container relative">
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
          <motion.p variants={itemVariants} className="section-subtitle max-w-4xl mx-auto">
            A comprehensive timeline showcasing my progression from foundational learning to real-world application development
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
            <div className="text-3xl mb-3 text-accent">
              <FaUser className="mx-auto" />
            </div>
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
                  <p className="text-xs text-secondary flex items-center justify-center gap-1">
                    <FaStar /> {githubData.stats.user.totalStars} Stars
                  </p>
                )}
              </>
            ) : (
              <p className="text-red-400">Failed to load</p>
            )}
          </motion.div>

          {/* Organization Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3 text-accent">
              <FaUsers className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">YC-Developers</h3>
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
                  <p className="text-xs text-secondary flex items-center justify-center gap-1">
                    <FaStar /> {githubData.stats.org.totalStars} Stars
                  </p>
                )}
              </>
            ) : (
              <p className="text-red-400">Failed to load</p>
            )}
          </motion.div>

          {/* Combined Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3 text-accent">
              <FaChartBar className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">Total Impact</h3>
            {githubData.loading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-secondary/30 rounded mb-2"></div>
                <div className="h-4 bg-secondary/30 rounded w-3/4 mx-auto"></div>
              </div>
            ) : githubData.stats ? (
              <>
                <p className="text-accent font-semibold">{githubData.stats.totalRepos} Total Repos</p>
                <p className="text-sm text-textPrimary/70 flex items-center justify-center gap-1">
                  <FaStar /> {githubData.stats.totalStars} Total Stars
                </p>
                {githubData.stats.user.languages.length > 0 && (
                  <p className="text-xs text-secondary">{githubData.stats.user.languages.slice(0, 3).join(', ')}</p>
                )}
              </>
            ) : (
              <p className="text-red-400">No data available</p>
            )}
          </motion.div>
        </motion.div>

        {/* Development Phases Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-purple-500 via-blue-500 to-accent rounded-full"></div>

          {/* Development Phases */}
          <div className="space-y-16">
            {developmentPhases.map((phase, phaseIndex) => (
              <motion.div
                key={phase.id}
                variants={phaseVariants}
                className={`relative ${
                  phaseIndex % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex flex-col md:flex-row items-start`}
              >
                {/* Phase indicator */}
                <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-12 h-12 rounded-full border-4 ${getPhaseColor(phase.color)} z-10 flex items-center justify-center`}>
                  <phase.icon className="text-lg" />
                </div>

                {/* Phase content */}
                <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${
                  phaseIndex % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                }`}>
                  <motion.div
                    className={`card p-8 bg-gradient-to-br ${phase.gradient} border ${phase.borderColor}`}
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Phase header */}
                    <div className="mb-6">
                      <div className="flex items-center mb-3">
                        <phase.icon className="text-3xl mr-3 text-accent" />
                        <span className={`text-sm px-3 py-1 rounded-full border ${getPhaseColor(phase.color)}`}>
                          {phase.period}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{phase.title}</h3>
                      <p className="text-lg text-accent font-medium mb-3">{phase.subtitle}</p>
                      <p className="text-textPrimary/80 leading-relaxed">{phase.description}</p>
                    </div>

                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* What's Next Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-20"
        >
          <motion.div
            variants={itemVariants}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <futureGoals.icon className="text-4xl mr-3 text-accent" />
              <h3 className="text-3xl font-bold">{futureGoals.title}</h3>
            </div>
            <p className="text-xl text-accent font-medium mb-4">{futureGoals.subtitle}</p>
            <p className="text-textPrimary/80 max-w-3xl mx-auto leading-relaxed">{futureGoals.description}</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {futureGoals.goals.map((goal, goalIndex) => (
              <motion.div
                key={goalIndex}
                variants={itemVariants}
                className={`card-animated p-6 text-center ${getGoalColor(goal.color)}`}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl mb-4">
                  <goal.icon className="mx-auto" />
                </div>
                <h4 className="text-xl font-bold mb-3">{goal.title}</h4>
                <p className="text-sm leading-relaxed">{goal.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Summary */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12 p-8 card bg-gradient-to-r from-accent/10 to-secondary/10 border border-accent/30"
          >
            <h4 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
              <FaChartLine className="text-accent" />
              <span className="text-accent">Journey Summary</span>
            </h4>
            <p className="text-lg text-textPrimary/90 max-w-4xl mx-auto leading-relaxed">
              My development journey demonstrates a clear progression from foundational learning to backend and frontend development,
              culminating in real-world applications that solve practical problems. Each phase has built upon the previous,
              creating a comprehensive skill set that enables me to tackle complex challenges and deliver impactful solutions.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;

import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { githubService } from '../services/githubService';
import {
  FaSeedling,
  FaTools,
  FaReact,
  FaRocket,
  FaStar,
  FaPalette,
  FaGraduationCap,
  FaClipboardList,
  FaBriefcase,
  FaShoppingCart,
  FaBuilding,
  FaUser,
  FaUsers,
  FaChartBar,
  FaBook,
  FaHandshake,
  FaLightbulb,
  FaChartLine,
  FaExternalLinkAlt,
  FaCode
} from 'react-icons/fa';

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
  const [activePhase, setActivePhase] = useState(null);

  // Development Journey Phases with specific repositories
  const developmentPhases = [
    {
      id: 'early-development',
      title: 'Early Development Phase',
      subtitle: 'Foundational Learning & Exploration',
      period: '2022 - Early 2023',
      description: 'Building foundational skills in web development, focusing on CSS fundamentals and collaborative development practices.',
      icon: FaSeedling,
      color: 'green',
      gradient: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
      projects: [
        {
          name: 'Developer Team (CSS)',
          description: 'Collaborative initiative focused on CSS basics and teamwork fundamentals.',
          tech: ['CSS', 'HTML', 'Collaboration'],
          repo: 'https://github.com/YC-Developers/Developer-team',
          icon: FaPalette,
          highlights: ['CSS Fundamentals', 'Team Collaboration', 'Version Control']
        }
      ]
    },
    {
      id: 'backend-development',
      title: 'Backend Development Phase',
      subtitle: 'Laravel Focus & Server-Side Mastery',
      period: 'Mid 2023 - Late 2023',
      description: 'Deep dive into backend development with Laravel, building robust web applications with CRUD functionality and database management.',
      icon: FaTools,
      color: 'purple',
      gradient: 'from-purple-500/20 to-violet-500/20',
      borderColor: 'border-purple-500/30',
      projects: [
        {
          name: 'SDMS',
          description: 'Student Management System with comprehensive CRUD functionality for educational institutions.',
          tech: ['Laravel', 'PHP', 'Blade', 'MySQL'],
          repo: 'https://github.com/Yackx-tx/sdms_laravel',
          icon: FaGraduationCap,
          highlights: ['Database Design', 'Authentication', 'CRUD Operations']
        },
        {
          name: 'Task Manager Laravel',
          description: 'Task management application with Laravel Blade templates and user authentication.',
          tech: ['Laravel', 'PHP', 'Blade', 'MySQL'],
          repo: 'https://github.com/Yackx-tx/taskmanager_laravel',
          icon: FaClipboardList,
          highlights: ['Task Management', 'User Authentication', 'Blade Templates']
        }
      ]
    },
    {
      id: 'frontend-development',
      title: 'Frontend Development Phase',
      subtitle: 'JavaScript & React/Next.js Expertise',
      period: 'Late 2023 - Early 2024',
      description: 'Transitioning to modern frontend development with JavaScript, React, and Next.js, building interactive user interfaces and e-commerce platforms.',
      icon: FaReact,
      color: 'blue',
      gradient: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30',
      projects: [
        {
          name: 'MovieBazer Streaming Platform',
          description: 'A dynamic movie streaming application that showcases advanced JavaScript skills through seamless integration with an online movie database API. Users can browse, search, and explore a vast collection of movies.',
          tech: ['JavaScript', 'DOM Manipulation', 'ES6+'],
          repo: 'https://github.com/Yackx-tx/MovieBazer_V1',
          icon: FaBriefcase,
          highlights: ['Professional Development', 'JavaScript Mastery', 'Problem Solving']
        },
        {
          name: 'E-commerce Platform',
          description: 'Modern e-commerce platform built with Next.js and TypeScript, featuring advanced functionality.',
          tech: ['Next.js', 'TypeScript', 'React', 'E-commerce'],
          repo: 'https://github.com/Yackx-tx/nextjs-commerce',
          icon: FaShoppingCart,
          highlights: ['TypeScript', 'E-commerce', 'Modern React']
        }
      ]
    },
    {
      id: 'real-world-application',
      title: 'Real-World Application Phase',
      subtitle: 'Full-Stack & Problem-Solving',
      period: 'Mid 2024 - Present',
      description: 'Applying full-stack skills to solve real-world problems, building comprehensive systems for organizations and businesses.',
      icon: FaRocket,
      color: 'accent',
      gradient: 'from-yellow-500/20 to-orange-500/20',
      borderColor: 'border-yellow-500/30',
      projects: [
        {
          name: 'SMART-SAMS Edu System',
          description: 'SMART-SAMS (School Attendance Management System) - A comprehensive attendance tracking and management solution for Rwandan Schools. Features multi-role access (Admin, Teachers, Parents), real-time attendance monitoring, automated reporting, and secure communication channels.',
          tech: ['Laravel', 'React', 'MySql', 'PHP', 'Blade'],
          repo: 'https://github.com/YC-Developers/SMART-SAMS_V1',
          icon: FaBuilding,
          highlights: ['Real-World Impact', 'System Architecture', 'Business Solutions']
        }
      ]
    }
  ];

  // What's Next section
  const futureGoals = {
    title: "What's Next?",
    subtitle: 'Future Development Goals',
    description: 'Continuing the journey towards becoming a well-rounded full-stack developer with focus on modern technologies and open-source contributions.',
    icon: FaStar,
    goals: [
      {
        title: 'MERN Stack Mastery',
        description: 'Deep dive into MongoDB, Express.js, React, and Node.js ecosystem',
        icon: FaBook,
        color: 'green'
      },
      {
        title: 'Open Source Contributions',
        description: 'Contributing to meaningful open-source projects and building community presence',
        icon: FaHandshake,
        color: 'blue'
      },
      {
        title: 'Impactful Applications',
        description: 'Building full-stack applications that solve real-world problems and create value',
        icon: FaLightbulb,
        color: 'purple'
      }
    ]
  };

  // Fetch GitHub data
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setGithubData(prev => ({ ...prev, loading: true }));

        // Fetch user and organization data in parallel
        const [userData, orgData] = await Promise.all([
          githubService.getComprehensiveUserData('Yackx-tx'),
          githubService.getComprehensiveOrgData('YC-Developers')
        ]);

        // Parse repository statistics
        const userStats = githubService.parseRepoData(userData.repos);
        const orgStats = githubService.parseRepoData(orgData.repos);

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
        staggerChildren: 0.2,
        when: "beforeChildren",
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const phaseVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const getPhaseColor = (color) => {
    switch (color) {
      case 'green':
        return 'border-green-500 bg-green-500/10 text-green-400';
      case 'purple':
        return 'border-purple-500 bg-purple-500/10 text-purple-400';
      case 'blue':
        return 'border-blue-500 bg-blue-500/10 text-blue-400';
      case 'accent':
        return 'border-accent bg-accent/10 text-accent';
      default:
        return 'border-accent bg-accent/10 text-accent';
    }
  };

  const getGoalColor = (color) => {
    switch (color) {
      case 'green':
        return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'blue':
        return 'text-blue-400 bg-blue-500/10 border-blue-500/30';
      case 'purple':
        return 'text-purple-400 bg-purple-500/10 border-purple-500/30';
      default:
        return 'text-accent bg-accent/10 border-accent/30';
    }
  };

  return (
    <section id="timeline" className="py-20 bg-primary/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5"></div>

      <div className="section-container relative">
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
          <motion.p variants={itemVariants} className="section-subtitle max-w-4xl mx-auto">
            A comprehensive timeline showcasing my progression from foundational learning to real-world application development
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
            <div className="text-3xl mb-3 text-accent">
              <FaUser className="mx-auto" />
            </div>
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
                  <p className="text-xs text-secondary flex items-center justify-center gap-1">
                    <FaStar /> {githubData.stats.user.totalStars} Stars
                  </p>
                )}
              </>
            ) : (
              <p className="text-red-400">Failed to load</p>
            )}
          </motion.div>

          {/* Organization Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3 text-accent">
              <FaUsers className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">YC-Developers</h3>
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
                  <p className="text-xs text-secondary flex items-center justify-center gap-1">
                    <FaStar /> {githubData.stats.org.totalStars} Stars
                  </p>
                )}
              </>
            ) : (
              <p className="text-red-400">Failed to load</p>
            )}
          </motion.div>

          {/* Combined Stats */}
          <motion.div variants={itemVariants} className="card-animated p-6 text-center">
            <div className="text-3xl mb-3 text-accent">
              <FaChartBar className="mx-auto" />
            </div>
            <h3 className="text-xl font-bold mb-2">Total Impact</h3>
            {githubData.loading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-secondary/30 rounded mb-2"></div>
                <div className="h-4 bg-secondary/30 rounded w-3/4 mx-auto"></div>
              </div>
            ) : githubData.stats ? (
              <>
                <p className="text-accent font-semibold">{githubData.stats.totalRepos} Total Repos</p>
                <p className="text-sm text-textPrimary/70 flex items-center justify-center gap-1">
                  <FaStar /> {githubData.stats.totalStars} Total Stars
                </p>
                {githubData.stats.user.languages.length > 0 && (
                  <p className="text-xs text-secondary">{githubData.stats.user.languages.slice(0, 3).join(', ')}</p>
                )}
              </>
            ) : (
              <p className="text-red-400">No data available</p>
            )}
          </motion.div>
        </motion.div>

        {/* Development Phases Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="relative"
        >
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-purple-500 via-blue-500 to-accent rounded-full"></div>

          {/* Development Phases */}
          <div className="space-y-16">
            {developmentPhases.map((phase, phaseIndex) => (
              <motion.div
                key={phase.id}
                variants={phaseVariants}
                className={`relative ${
                  phaseIndex % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex flex-col md:flex-row items-start`}
              >
                {/* Phase indicator */}
                <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-12 h-12 rounded-full border-4 ${getPhaseColor(phase.color)} z-10 flex items-center justify-center`}>
                  <phase.icon className="text-lg" />
                </div>

                {/* Phase content */}
                <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${
                  phaseIndex % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                }`}>
                  <motion.div
                    className={`card p-8 bg-gradient-to-br ${phase.gradient} border ${phase.borderColor}`}
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Phase header */}
                    <div className="mb-6">
                      <div className="flex items-center mb-3">
                        <phase.icon className="text-3xl mr-3 text-accent" />
                        <span className={`text-sm px-3 py-1 rounded-full border ${getPhaseColor(phase.color)}`}>
                          {phase.period}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{phase.title}</h3>
                      <p className="text-lg text-accent font-medium mb-3">{phase.subtitle}</p>
                      <p className="text-textPrimary/80 leading-relaxed">{phase.description}</p>
                    </div>

                    {/* Projects */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-accent mb-4">Key Projects:</h4>
                      {phase.projects.map((project, projectIndex) => (
                        <motion.div
                          key={projectIndex}
                          className="bg-primary/30 rounded-lg p-4 border border-secondary/20 hover:border-accent/30 transition-all duration-300 cursor-pointer"
                          whileHover={{ scale: 1.02 }}
                          onClick={() => window.open(project.repo, '_blank')}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center">
                              <project.icon className="text-xl mr-3 text-accent" />
                              <h5 className="font-bold text-lg">{project.name}</h5>
                            </div>
                            <FaExternalLinkAlt className="w-4 h-4 text-accent" />
                          </div>
                          <p className="text-sm text-textPrimary/70 mb-3">{project.description}</p>

                          {/* Technologies */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.tech.map((tech, techIndex) => (
                              <span key={techIndex} className="text-xs bg-secondary/20 px-2 py-1 rounded-full border border-secondary/30 flex items-center gap-1">
                                <FaCode className="text-xs" />
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Highlights */}
                          <div className="flex flex-wrap gap-2">
                            {project.highlights.map((highlight, highlightIndex) => (
                              <span key={highlightIndex} className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full border border-accent/30">
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* What's Next Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-20"
        >
          <motion.div
            variants={itemVariants}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <futureGoals.icon className="text-4xl mr-3 text-accent" />
              <h3 className="text-3xl font-bold">{futureGoals.title}</h3>
            </div>
            <p className="text-xl text-accent font-medium mb-4">{futureGoals.subtitle}</p>
            <p className="text-textPrimary/80 max-w-3xl mx-auto leading-relaxed">{futureGoals.description}</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {futureGoals.goals.map((goal, goalIndex) => (
              <motion.div
                key={goalIndex}
                variants={itemVariants}
                className={`card-animated p-6 text-center ${getGoalColor(goal.color)}`}
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-3xl mb-4">
                  <goal.icon className="mx-auto" />
                </div>
                <h4 className="text-xl font-bold mb-3">{goal.title}</h4>
                <p className="text-sm leading-relaxed">{goal.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Summary */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-12 p-8 card bg-gradient-to-r from-accent/10 to-secondary/10 border border-accent/30"
          >
            <h4 className="text-2xl font-bold mb-4 flex items-center justify-center gap-2">
              <FaChartLine className="text-accent" />
              <span className="text-accent">Journey Summary</span>
            </h4>
            <p className="text-lg text-textPrimary/90 max-w-4xl mx-auto leading-relaxed">
              My development journey demonstrates a clear progression from foundational learning to backend and frontend development,
              culminating in real-world applications that solve practical problems. Each phase has built upon the previous,
              creating a comprehensive skill set that enables me to tackle complex challenges and deliver impactful solutions.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TimelineSection;

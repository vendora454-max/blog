import React, { useState, useRef, Suspense } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import WaveAnimation from './three/WaveAnimation';
import {
  FaLaravel,
  FaPhp,
  FaReact,
  FaJs,
  FaDatabase,
  FaGitAlt,
  FaMobile,
  FaPaintBrush,
  FaCode,
  FaTools
} from 'react-icons/fa';
import {
  SiFlutter,
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiLaravel
} from 'react-icons/si';

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Real skills data based on GitHub repositories
  const skills = [
    {
      id: 1,
      name: 'Laravel',
      level: 100,
      category: 'backend',
      description: 'Building robust web applications with Laravel PHP framework, including authentication, database management, and RESTful APIs.',
      icon: <FaLaravel className="text-red-500" />
    },
    {
      id: 2,
      name: 'PHP',
      level: 90,
      category: 'backend',
      description: 'Server-side scripting for web development, creating dynamic content and database interactions.',
      icon: <FaPhp className="text-purple-600" />
    },
    {
      id: 3,
      name: 'Blade',
      level: 85,
      category: 'frontend',
      description: 'Laravel\'s templating engine for creating reusable and maintainable view components.',
      icon: <FaCode className="text-orange-500" />
    },
    {
      id: 4,
      name: 'MySQL',
      level: 90,
      category: 'backend',
      description: 'Database design, optimization, and management for web applications.',
      icon: <SiMysql className="text-blue-600" />
    },
    {
      id: 5,
      name: 'React',
      level: 80,
      category: 'frontend',
      description: 'Building interactive user interfaces with React and its ecosystem.',
      icon: <FaReact className="text-blue-400" />
    },
    {
      id: 6,
      name: 'JavaScript',
      level: 90,
      category: 'frontend',
      description: 'Modern JavaScript for creating dynamic web applications and enhancing user experience.',
      icon: <FaJs className="text-yellow-400" />
    },
    {
      id: 7,
      name: 'Flutter',
      level: 70,
      category: 'mobile',
      description: 'Cross-platform mobile app development with Flutter and Dart.',
      icon: <SiFlutter className="text-blue-500" />
    },
    {
      id: 8,
      name: 'CSS/Tailwind',
      level: 75,
      category: 'frontend',
      description: 'Creating responsive and visually appealing designs with CSS and Tailwind CSS.',
      icon: <SiTailwindcss className="text-cyan-400" />
    },
    {
      id: 9,
      name: 'TypeScript',
      level: 65,
      category: 'frontend',
      description: 'Type-safe JavaScript development for more maintainable code.',
      icon: <SiTypescript className="text-blue-600" />
    },
    {
      id: 10,
      name: 'Git/GitHub',
      level: 80,
      category: 'devops',
      description: 'Version control and collaborative development using Git and GitHub.',
      icon: <FaGitAlt className="text-orange-500" />
    },
  ];

  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
  };

  // Get category color
  const getCategoryColor = (category) => {
    switch (category) {
      case 'frontend':
        return 'from-accent/20 to-accent/40 border-accent/30';
      case 'backend':
        return 'from-secondary/20 to-secondary/40 border-secondary/30';
      case 'mobile':
        return 'from-purple-500/20 to-purple-500/40 border-purple-500/30';
      case 'devops':
        return 'from-green-500/20 to-green-500/40 border-green-500/30';
      default:
        return 'from-accent/20 to-accent/40 border-accent/30';
    }
  };

  // Get category badge color
  const getCategoryBadgeColor = (category) => {
    switch (category) {
      case 'frontend':
        return 'bg-accent/20 text-accent border-accent/30';
      case 'backend':
        return 'bg-secondary/20 text-secondary border-secondary/30';
      case 'mobile':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'devops':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-accent/20 text-accent border-accent/30';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="skills" className="py-20 bg-primary relative overflow-hidden">
      {/* Three.js Wave Background */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <Canvas camera={{ position: [0, 2, 8], fov: 75 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[0, 5, 5]} intensity={0.6} />
          <Suspense fallback={null}>
            <WaveAnimation width={60} height={60} intensity={0.8} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
          />
        </Canvas>
      </div>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Technical <span className="text-accent">Skills</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle max-w-3xl mx-auto">
            Explore my technical expertise through this interactive visualization
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.id}
              variants={itemVariants}
              className="relative h-64 perspective-1000"
              onClick={() => handleSkillClick(skill)}
            >
              <motion.div
                className="relative w-full h-full preserve-3d cursor-pointer"
                whileHover={{ rotateY: 180 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front Face */}
                <div className={`absolute inset-0 w-full h-full backface-hidden card-animated p-6 bg-gradient-to-br ${getCategoryColor(skill.category)}`}>
                  <div className="flex items-center mb-4">
                    <div className="text-3xl mr-3">{skill.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold">{skill.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full border ${getCategoryBadgeColor(skill.category)}`}>
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Proficiency</span>
                      <span className="text-accent font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-primary/50 rounded-full h-2">
                      <motion.div
                        className="bg-accent h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 text-accent text-sm font-medium">
                    Hover to see details →
                  </div>
                </div>

                {/* Back Face */}
                <div
                  className={`absolute inset-0 w-full h-full backface-hidden card-animated p-6 bg-gradient-to-br ${getCategoryColor(skill.category)} border-2`}
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center mb-4">
                        <div className="text-2xl mr-3">{skill.icon}</div>
                        <div>
                          <h3 className="text-lg font-bold">{skill.name}</h3>
                          <span className={`text-xs px-2 py-1 rounded-full border ${getCategoryBadgeColor(skill.category)}`}>
                            {skill.category}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-textPrimary/90 leading-relaxed mb-4">
                        {skill.description}
                      </p>

                      <div className="mb-4">
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Experience Level</span>
                          <span className="text-accent font-bold">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-primary/50 rounded-full h-2">
                          <div
                            className="bg-accent h-2 rounded-full"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="text-accent text-xs font-medium">
                      Click for more details →
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skill Details Modal */}
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedSkill(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-primary max-w-md w-full rounded-xl p-6 border border-secondary/30"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="text-2xl mr-3">{selectedSkill.icon}</div>
                  <h3 className="text-2xl font-bold">{selectedSkill.name}</h3>
                </div>
                <span className="text-accent font-bold">{selectedSkill.level}%</span>
              </div>

              <div className="w-full bg-primary/50 rounded-full h-2 mb-6">
                <div
                  className="bg-accent h-2 rounded-full"
                  style={{ width: `${selectedSkill.level}%` }}
                />
              </div>

              <p className="mb-4">{selectedSkill.description}</p>

              <button
                className="btn btn-secondary w-full"
                onClick={() => setSelectedSkill(null)}
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;

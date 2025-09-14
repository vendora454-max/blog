import React, { useState, useRef, Suspense } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import FloatingObjects from './three/FloatingObjects';

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedProject, setSelectedProject] = useState(null);

  // Enhanced project portfolio showcasing diverse technical expertise
  const projects = [
    {
      id: 1,
      title: 'Enterprise Task Management Platform',
      description: 'A sophisticated task management ecosystem built with Laravel, featuring advanced user authentication, real-time collaboration, automated workflow management, and comprehensive analytics dashboard for enterprise-level productivity optimization.',
      technologies: ['Laravel 11', 'PHP 8.2', 'Vue.js', 'MySQL', 'Redis', 'WebSockets'],
      image: '/images/projects/task-manager.jpg',
      demoUrl: 'https://github.com/Yackx-tx/taskmanager_laravel',
      repoUrl: 'https://github.com/Yackx-tx/taskmanager_laravel',
      category: 'Full-Stack Web Development',
      status: 'Production Ready',
      features: ['Real-time Collaboration', 'Advanced Analytics', 'Role-based Access Control', 'API Integration']
    },
    {
      id: 2,
      title: 'AI-Powered Student Management System',
      description: 'An intelligent educational platform leveraging machine learning for predictive analytics, automated grading systems, and personalized learning pathways. Features comprehensive student lifecycle management with advanced reporting capabilities.',
      technologies: ['Laravel 12', 'Python', 'TensorFlow', 'PostgreSQL', 'Docker', 'AWS'],
      image: '/images/projects/student-management.jpg',
      demoUrl: 'https://github.com/Yackx-tx/sdms_laravel',
      repoUrl: 'https://github.com/Yackx-tx/sdms_laravel',
      category: 'EdTech & AI',
      status: 'Beta Testing',
      features: ['AI-Driven Insights', 'Automated Grading', 'Performance Prediction', 'Mobile Integration']
    },
    {
      id: 3,
      title: 'Cross-Platform Productivity Suite',
      description: 'A comprehensive mobile application built with Flutter, offering seamless task management, team collaboration, and productivity tracking across iOS and Android platforms with offline-first architecture and cloud synchronization.',
      technologies: ['Flutter 3.16', 'Dart', 'Firebase', 'GraphQL', 'Bloc Pattern', 'Hive DB'],
      image: '/images/projects/flutter-app.jpg',
      demoUrl: 'https://github.com/Yackx-tx/flutter_task_manager_app',
      repoUrl: 'https://github.com/Yackx-tx/flutter_task_manager_app',
      category: 'Mobile Development',
      status: 'App Store Ready',
      features: ['Offline-First Architecture', 'Real-time Sync', 'Cross-Platform', 'Advanced Animations']
    },
    {
      id: 4,
      title: 'Next-Gen E-Commerce Ecosystem',
      description: 'A cutting-edge e-commerce platform built with Next.js 14, featuring server-side rendering, advanced SEO optimization, AI-powered recommendations, and integrated payment processing with real-time inventory management.',
      technologies: ['Next.js 14', 'TypeScript', 'Prisma', 'Stripe', 'Vercel', 'Tailwind CSS'],
      image: '/images/projects/ecommerce-platform.jpg',
      demoUrl: 'https://github.com/Yackx-tx/nextjs-commerce',
      repoUrl: 'https://github.com/Yackx-tx/nextjs-commerce',
      category: 'E-Commerce & Fintech',
      status: 'Production Ready',
      features: ['AI Recommendations', 'Advanced SEO', 'Payment Integration', 'Real-time Analytics']
    },
    {
      id: 5,
      title: 'NYANZA TSS Digital Transformation',
      description: 'A comprehensive digital transformation solution for NYANZA Technical Secondary School, featuring automated recruitment processes, student information systems, staff management, and integrated communication platforms with advanced reporting.',
      technologies: ['React 18', 'Node.js', 'MongoDB', 'Express', 'Socket.io', 'JWT'],
      image: '/images/projects/nyanza-tss.jpg',
      demoUrl: 'https://github.com/Yackx-tx/NYANZA_TSS',
      repoUrl: 'https://github.com/Yackx-tx/NYANZA_TSS',
      category: 'Educational Technology',
      status: 'Deployed',
      features: ['Automated Workflows', 'Digital Communication', 'Advanced Reporting', 'Multi-role Access']
    },

  ];

  const handleProjectClick = (project) => {
    setSelectedProject(project);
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
    <section id="projects" className="py-20 bg-primary/95 relative overflow-hidden">
      {/* Three.js Background */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={0.5} />
          <Suspense fallback={null}>
            <FloatingObjects count={6} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
            autoRotate
            autoRotateSpeed={0.3}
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
            Featured <span className="text-accent">Projects</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle max-w-3xl mx-auto">
            Explore my recent work through these interactive project showcases
          </motion.p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="relative h-80 perspective-1000"
              onClick={() => handleProjectClick(project)}
            >
              <motion.div
                className="relative w-full h-full preserve-3d cursor-pointer"
                whileHover={{ rotateY: 180 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Front Face */}
                <div className="absolute inset-0 w-full h-full backface-hidden project-card group">
                  <div className="project-card-image">
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-accent/20 flex items-center justify-center">
                      <div className="text-6xl font-bold text-textPrimary/20">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div className="project-card-content">
                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-description line-clamp-3">{project.description}</p>
                    <div className="project-card-tech">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 text-accent text-sm font-medium">
                      Hover to see details →
                    </div>
                  </div>
                </div>

                {/* Back Face */}
                <div
                  className="absolute inset-0 w-full h-full backface-hidden project-card bg-gradient-to-br from-accent/10 to-secondary/20 border-accent/30"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <div className="p-6 h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-accent mb-4">{project.title}</h3>
                      <p className="text-textPrimary/90 text-sm mb-4 leading-relaxed">{project.description}</p>
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-accent mb-2">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <span key={techIndex} className="tech-tag text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="project-card-links">
                      <a
                        href={project.demoUrl}
                        className="project-link text-sm"
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                      </a>
                      <a
                        href={project.repoUrl}
                        className="project-link text-sm"
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Details Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="card max-w-2xl w-full p-8 relative self-start h-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-secondary/20 hover:bg-secondary/40 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="mb-6">
                <div className="w-full h-48 bg-gradient-to-br from-secondary/30 to-accent/20 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-4xl font-bold text-textPrimary/30">
                    {selectedProject.title.split(' ')[0]}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-accent">{selectedProject.title}</h3>
                <p className="text-textPrimary/80 mb-6 leading-relaxed">{selectedProject.description}</p>
              </div>

              <div className="mb-8">
                <h4 className="text-lg font-medium mb-4 text-accent">Technologies Used</h4>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag text-sm px-4 py-2">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={selectedProject.demoUrl}
                  className="btn btn-primary flex-1 text-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
                <a
                  href={selectedProject.repoUrl}
                  className="btn btn-outline flex-1 text-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  View Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;

import React, { useRef, Suspense } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import DNAHelix from './three/DNAHelix';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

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

  const skills = [
    { name: "Laravel Development", level: 100, icon: <FaLaravel className="text-red-500" /> },
    { name: "React Development", level: 90, icon: <FaReact className="text-blue-400" /> },
    { name: "Flutter Development", level: 75, icon: <SiFlutter className="text-sky-500" /> },
    { name: "Database Management (MySQL, PostgreSQL)", level: 80, icon: <FaNodeJs className="text-green-500" /> },
    { name: "Node.js & Express.js", level: 78, icon: <FaNodeJs className="text-green-600" /> },
    { name: "Next.js Development", level: 82, icon: <SiNextdotjs className="text-black dark:text-white" /> },
    { name: "Tailwind CSS & UI/UX Design", level: 84, icon: <SiTailwindcss className="text-cyan-400" /> },
    { name: "TypeScript", level: 77, icon: <SiTypescript className="text-blue-600" /> },
    { name: "Docker & Containerization", level: 70, icon: <FaDocker className="text-sky-600" /> },
    { name: "CI/CD & DevOps (GitHub Actions, GitLab CI)", level: 65, icon: <FaGitAlt className="text-orange-700" /> },
    { name: "Cloud Platforms (AWS, Firebase)", level: 68, icon: <FaAws className="text-orange-500" /> },
    { name: "Python (Flask, Django)", level: 72, icon: <FaPython className="text-yellow-400" /> },
    { name: "AI/ML Basics (TensorFlow, OpenCV)", level: 60, icon: <SiTensorflow className="text-orange-600" /> },
    { name: "GraphQL & RESTful APIs", level: 74, icon: <SiGraphql className="text-pink-500" /> },
    { name: "Version Control (Git, GitHub, GitLab)", level: 88, icon: <FaGitAlt className="text-orange-700" /> },
  ];

  return (
    <section id="about" className="py-20 bg-primary relative overflow-hidden">
      {/* Three.js DNA Helix Background */}
      <div className="absolute inset-0 -z-10 opacity-25">
        <Canvas camera={{ position: [3, 0, 6], fov: 75 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[2, 5, 5]} intensity={0.6} />
          <Suspense fallback={null}>
            <DNAHelix height={10} radius={2} segments={50} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
            autoRotate
            autoRotateSpeed={0.2}
          />
        </Canvas>
      </div>
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center"
        >
          {/* Profile Image */}
          <motion.div variants={itemVariants} className="lg:col-span-1 flex justify-center">
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-accent/20 to-secondary/20 p-1 backdrop-blur-sm border border-accent/30"
              >
                <img
                  src="/images/profile-about.png"
                  alt="About Yackx-Dev"
                  className="w-full h-full rounded-2xl object-cover"
                  onError={(e) => {
                    e.target.src = "/profile.jpg"; // Fallback to existing image
                  }}
                />
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-12 h-12 border-2 border-accent rounded-full opacity-60"
              />
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-4 -left-4 w-8 h-8 border-2 border-secondary rounded-full opacity-40"
              />
            </div>
          </motion.div>

          {/* About Text */}
          <motion.div variants={containerVariants} className="lg:col-span-2">
            <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-6">
              About <span className="text-accent">Me</span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg mb-6 opacity-80">
              I'm a dedicated software developer with a focus on creating quality software solutions through collaboration.
              My expertise spans across modern stacks such as Laravel, React, Flutter, Next.js, Node.js, Docker, and Cloud platforms.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg mb-8 opacity-80">
              I've developed several projects including task management systems, student management systems, and
              stock management applications. I'm passionate about creating efficient, user-friendly applications
              that solve real-world problems.
            </motion.p>

            <motion.div variants={itemVariants}>
              <a
                href="#contact"
                className="btn btn-secondary inline-flex items-center"
              >
                Let's Connect
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-16"
        >
          <motion.div variants={containerVariants} className="bg-primary/30 backdrop-blur-md p-10 rounded-2xl border border-secondary/30">
            <motion.h3 variants={itemVariants} className="text-3xl font-bold mb-10 text-center">
              ⚡ Skills Overview
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center bg-primary/50 p-6 rounded-xl shadow-lg border border-accent/20"
                >
                  <div className="text-5xl mb-4">{skill.icon}</div>
                  <h4 className="text-lg font-semibold mb-2 text-center">{skill.name}</h4>

                  {/* Circular Progress */}
                  <div className="relative w-24 h-24 mb-2">
                    <svg className="absolute top-0 left-0 w-full h-full -rotate-90">
                      <circle
                        className="text-secondary/30"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        r="44"
                        cx="50%"
                        cy="50%"
                      />
                      <motion.circle
                        className="text-accent"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        r="44"
                        cx="50%"
                        cy="50%"
                        strokeDasharray={2 * Math.PI * 44}
                        strokeDashoffset={2 * Math.PI * 44}
                        animate={{ strokeDashoffset: (1 - skill.level / 100) * (2 * Math.PI * 44) }}
                        transition={{ duration: 1.2, ease: "easeInOut" }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-accent">
                      {skill.level}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

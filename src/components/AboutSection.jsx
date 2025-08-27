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
    { name: 'Laravel Development', level: 85 },
    { name: 'React Development', level: 80 },
    { name: 'Flutter Development', level: 75 },
    { name: 'Database Management', level: 80 },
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
              My expertise spans across various technologies including Laravel, React, and Flutter for building
              modern web and mobile applications.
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
          <motion.div variants={containerVariants} className="bg-primary/30 backdrop-blur-sm p-8 rounded-xl border border-secondary/20">
            <motion.h3 variants={itemVariants} className="text-2xl font-bold mb-6 text-center">
              Skills Overview
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-accent">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-primary/50 rounded-full h-2.5">
                    <motion.div
                      className="bg-accent h-2.5 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.3 + (index * 0.1) }}
                    />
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

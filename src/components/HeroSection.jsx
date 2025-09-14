import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { FaBolt, FaLaptopCode } from 'react-icons/fa';
import HeroBackground from './three/HeroBackground';
import GeometricBackground from './three/GeometricBackground';

const HeroSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-15">
      {/* Three.js Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Suspense fallback={null}>
            <GeometricBackground count={isMobile ? 800 : 1500} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center z-10 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-2 lg:order-1 text-center lg:text-left space-y-6"
          >
            {/* Professional Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <span className="text-accent font-medium text-base md:text-lg tracking-wide uppercase">
                Hello, I'm
              </span>
            </motion.div>

            {/* Main Name & Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-heading"
            >
              <span className="block text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-textPrimary leading-tight">
                Yannick Gisubizo
              </span>
              <span className="block text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-light text-accent mt-1 tracking-wide">
                Software Developer
              </span>
            </motion.h1>

            {/* Professional Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-base md:text-lg lg:text-xl text-textPrimary/90 leading-relaxed max-w-xl"
            >
              Passionate about crafting exceptional digital experiences through
              <span className="text-accent font-medium"> innovative solutions</span> and
              <span className="text-accent font-medium"> collaborative development</span>.
            </motion.p>

            {/* Professional Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-wrap gap-6 justify-center lg:justify-start"
            >
              <div className="text-center lg:text-left">
                <div className="text-xl md:text-2xl font-bold text-accent">3+</div>
                <div className="text-xs md:text-sm text-textPrimary/70 uppercase tracking-wide">Years Experience</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl md:text-2xl font-bold text-accent">15+</div>
                <div className="text-xs md:text-sm text-textPrimary/70 uppercase tracking-wide">Projects Completed</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl md:text-2xl font-bold text-accent">5+</div>
                <div className="text-xs md:text-sm text-textPrimary/70 uppercase tracking-wide">Technologies</div>
              </div>
            </motion.div>

            {/* Call to Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-medium"
              >
                View My Work
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-outline px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-medium"
              >
                Let's Connect
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative max-w-sm lg:max-w-md xl:max-w-lg">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="w-72 h-80 sm:w-80 sm:h-96 md:w-96 md:h-[450px] lg:w-[450px] lg:h-[500px] xl:w-[500px] xl:h-[550px]"
              >
                <div className="relative w-full h-full">
                  {/* Professional border effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl transform rotate-2"></div>
                  <div className="absolute inset-0 bg-gradient-to-tl from-accent/10 to-secondary/10 rounded-2xl transform -rotate-2"></div>

                  <img
                    src="/images/profile-hero.png"
                    alt="Yannick - Software Developer"
                    className="relative w-full h-full object-cover object-center rounded-2xl shadow-2xl border-2 border-accent/20"
                    style={{
                      objectFit: 'cover',
                      objectPosition: 'center center'
                    }}
                    onError={(e) => {
                      e.target.src = "/profile.jpg";
                    }}
                  />
                </div>
              </motion.div>

              {/* Professional floating elements */}
              <motion.div
                animate={{ y: [-6, 6, -6], rotate: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 w-10 h-10 md:w-12 md:h-12 bg-accent/80 rounded-lg flex items-center justify-center shadow-lg"
              >
                <FaBolt className="text-primary text-lg md:text-xl" />
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6], rotate: [360, 180, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 w-8 h-8 md:w-10 md:h-10 bg-secondary/80 rounded-lg flex items-center justify-center shadow-lg"
              >
                <FaLaptopCode className="text-textPrimary text-sm md:text-lg" />
              </motion.div>

              <motion.div
                animate={{ x: [-4, 4, -4], y: [-2, 2, -2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 -left-6 w-6 h-6 md:w-8 md:h-8 bg-accent/60 rounded-full shadow-lg"
              />
            </div>
          </motion.div>
        </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 md:bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2 text-textPrimary/80">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-textPrimary/60 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ height: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 bg-accent rounded-full"
            />
          </motion.div>
        </div>
      </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

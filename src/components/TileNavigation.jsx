import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TileNavigation = () => {
  const [hoveredTile, setHoveredTile] = useState(null);
  const location = useLocation();

  const navigationTiles = [
    {
      id: '/',
      title: 'Home',
      subtitle: 'Welcome',
      icon: '🏠',
      gradient: 'from-yellow-400/20 to-amber-500/30',
      description: 'Explore my digital universe'
    },
    {
      id: '/about',
      title: 'About',
      subtitle: 'Who I Am',
      icon: '👨‍💻',
      gradient: 'from-burgundy-400/20 to-red-600/30',
      description: 'My journey and expertise'
    },
    {
      id: '/projects',
      title: 'Projects',
      subtitle: 'My Work',
      icon: '🚀',
      gradient: 'from-blue-400/20 to-cyan-500/30',
      description: 'Innovative solutions I\'ve built'
    },
    {
      id: '/blog',
      title: 'Blog',
      subtitle: 'My Thoughts',
      icon: '📝',
      gradient: 'from-purple-400/20 to-pink-500/30',
      description: 'Insights and tutorials'
    },
    {
      id: '/contact',
      title: 'Contact',
      subtitle: 'Get In Touch',
      icon: '📧',
      gradient: 'from-green-400/20 to-emerald-500/30',
      description: 'Let\'s create something amazing'
    }
  ];

  const tileVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50
    },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const glowVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 }
    },
    hover: {
      opacity: 0.8,
      scale: 1.2,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div className="fixed inset-0 bg-primary/95 backdrop-blur-lg z-40 flex items-center justify-center">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4 bg-gradient-to-r from-accent via-yellow-400 to-accent bg-clip-text text-transparent">
            Yannick
          </h1>
          <p className="text-xl text-textPrimary/80">
            Choose your destination
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {navigationTiles.map((tile, index) => (
            <motion.div
              key={tile.id}
              custom={index}
              variants={tileVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              className="relative group"
            >
              <Link
                to={tile.id}
                className="block relative"
                onMouseEnter={() => setHoveredTile(tile.id)}
                onMouseLeave={() => setHoveredTile(null)}
              >
                {/* Glow Effect */}
                <motion.div
                  variants={glowVariants}
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tile.gradient} blur-xl opacity-0 group-hover:opacity-100`}
                />

                {/* Tile Content */}
                <div className={`
                  relative bg-primary/30 backdrop-blur-sm border border-secondary/20 rounded-2xl p-8
                  transition-all duration-300 group-hover:border-accent/50
                  ${location.pathname === tile.id ? 'border-accent/70 bg-accent/10' : ''}
                `}>
                  {/* Icon */}
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {tile.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-heading font-bold mb-2 group-hover:text-accent transition-colors">
                    {tile.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-accent/80 text-lg mb-3">
                    {tile.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-textPrimary/60 text-sm">
                    {tile.description}
                  </p>

                  {/* Active Indicator */}
                  {location.pathname === tile.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4 w-3 h-3 bg-accent rounded-full"
                    />
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Close Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.history.back()}
            className="text-textPrimary/60 hover:text-accent transition-colors text-sm"
          >
            Press ESC or click here to close
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default TileNavigation;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const socialLinks = [
    {
      icon: FaGithub,
      href: 'https://github.com/Yackx-tx',
      label: 'GitHub',
      color: 'hover:text-gray-400'
    },
    {
      icon: FaLinkedin,
      href: 'https://linkedin.com/in/yannick-gisubizo',
      label: 'LinkedIn',
      color: 'hover:text-blue-400'
    },
    {
      icon: FaTwitter,
      href: 'https://twitter.com/yackx_tx',
      label: 'Twitter',
      color: 'hover:text-blue-300'
    },
    {
      icon: FaEnvelope,
      href: 'mailto:yannickgisubizo@gmail.com',
      label: 'Email',
      color: 'hover:text-accent'
    }
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.2 }}
            className="mb-4 space-y-3"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`
                  flex items-center justify-center w-12 h-12 bg-primary/90 backdrop-blur-sm
                  border border-secondary/30 rounded-full text-textPrimary/80
                  transition-all duration-300 hover:border-accent/50 hover:bg-accent/10
                  ${link.color}
                `}
                title={link.label}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleMenu}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`
          flex items-center justify-center w-14 h-14 rounded-full shadow-lg
          transition-all duration-300 border-2
          ${isOpen
            ? 'bg-accent border-accent text-primary'
            : 'bg-primary/90 border-secondary/30 text-accent hover:border-accent/50'
          }
        `}
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FaPlus className="w-6 h-6" />
        </motion.div>
      </motion.button>
    </div>
  );
};

export default FloatingActionButton;

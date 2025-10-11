import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import TileNavigation from './TileNavigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTileNav, setShowTileNav] = useState(false);
  const location = useLocation();

  const navItems = [
    { id: '/', label: 'Home' },
    { id: '/about', label: 'About' },
    { id: '/projects', label: 'Projects' },
    { id: '/blog', label: 'Blog' },
    { id: '/contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleKeyPress = (event) => {
      if (event.key === 'Escape') {
        setShowTileNav(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleTileNav = () => setShowTileNav(!showTileNav);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-primary/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center relative"
        >
          <Link to="/" className="flex items-center relative group">
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400/20 via-amber-400/25 to-yellow-500/20 blur-md"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.7, 0.3],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.img
              src="/logo.svg"
              alt="Yannick Logo"
              className="h-16 w-auto relative z-10 transition-all duration-300 group-hover:scale-110"
              whileHover={{
                filter: "drop-shadow(0 0 25px rgba(251, 191, 36, 0.8)) brightness(1.1)"
              }}
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={item.id}
              className={`text-lg font-medium transition-all duration-300 hover:text-accent ${
                location.pathname === item.id ? 'text-accent' : 'text-textPrimary'
              }`}
            >
              {item.label}
            </Link>
          ))}

          {/* Tile Navigation Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTileNav}
            className="ml-4 px-4 py-2 bg-accent/20 border border-accent/30 rounded-lg text-accent hover:bg-accent/30 transition-all duration-300"
          >
            <span className="text-sm font-medium">Menu</span>
          </motion.button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-textPrimary hover:text-accent transition-colors duration-300"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-primary/95 backdrop-blur-lg shadow-lg md:hidden py-4"
            >
              <div className="flex flex-col space-y-4 px-4">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.id}
                    className={`text-lg font-medium transition-all duration-300 hover:text-accent ${
                      location.pathname === item.id ? 'text-accent' : 'text-textPrimary'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Tile Navigation Overlay */}
      <AnimatePresence>
        {showTileNav && (
          <TileNavigation />
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

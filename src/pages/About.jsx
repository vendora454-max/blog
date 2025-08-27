import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
import TimelineSection from '../components/TimelineSection';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <AboutSection />
      <SkillsSection />
      <TimelineSection />
    </motion.div>
  );
};

export default About;

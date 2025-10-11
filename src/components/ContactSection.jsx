import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const mousePosition = useMousePosition();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '', // Spam protection
  });
  const [errors, setErrors] = useState({});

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    if (validateForm()) {
      try {
        const response = await fetch('/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (result.success) {
          setSubmitStatus('success');
          setFormSubmitted(true);
          setFormData({
            name: '',
            email: '',
            message: '',
            honeypot: '',
          });

          // Reset form after 5 seconds
          setTimeout(() => {
            setFormSubmitted(false);
            setSubmitStatus(null);
          }, 5000);
        } else {
          setSubmitStatus('error');
        }
      } catch (error) {
        console.error('Error sending message:', error);
        setSubmitStatus('error');
      }
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-16 bg-primary/95 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center mb-12"
        >
          <motion.h2 variants={itemVariants} className="section-title">
            Get In <span className="text-accent">Touch</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="section-subtitle max-w-2xl mx-auto">
            Have a project in mind or want to discuss opportunities? Send me a message!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="lg:col-span-2 card-animated p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Honeypot field - hidden from users */}
              <input
                type="text"
                name="honeypot"
                value={formData.honeypot}
                onChange={handleChange}
                style={{ display: 'none' }}
                tabIndex="-1"
                autoComplete="off"
              />

              <motion.div variants={itemVariants}>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-textPrimary">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-primary/30 border transition-all duration-300 ${
                    errors.name ? 'border-red-500' : 'border-secondary/30 focus:border-accent'
                  } rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50`}
                  disabled={formSubmitted || isSubmitting}
                  placeholder="Your full name"
                />
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-red-500 text-sm"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-textPrimary">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-primary/30 border transition-all duration-300 ${
                    errors.email ? 'border-red-500' : 'border-secondary/30 focus:border-accent'
                  } rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50`}
                  disabled={formSubmitted || isSubmitting}
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-red-500 text-sm"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </motion.div>

              <motion.div variants={itemVariants}>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-textPrimary">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className={`w-full px-4 py-3 bg-primary/30 border transition-all duration-300 ${
                    errors.message ? 'border-red-500' : 'border-secondary/30 focus:border-accent'
                  } rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50 resize-none`}
                  disabled={formSubmitted || isSubmitting}
                  placeholder="Tell me about your project or just say hello..."
                ></textarea>
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-red-500 text-sm"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full btn transition-all duration-300 ${
                    formSubmitted
                      ? 'btn-secondary'
                      : isSubmitting
                        ? 'btn-secondary cursor-not-allowed'
                        : 'btn-primary'
                  } flex items-center justify-center relative overflow-hidden`}
                  disabled={formSubmitted || isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : formSubmitted ? (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent!
                    </>
                  ) : (
                    'Send Message'
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 bg-red-500/20 border border-red-500/30 rounded-md text-red-400 text-sm text-center"
                  >
                    Failed to send message. Please try again or contact me directly.
                  </motion.div>
                )}

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 bg-green-500/20 border border-green-500/30 rounded-md text-green-400 text-sm text-center"
                  >
                    Thank you! Your message has been sent successfully.
                  </motion.div>
                )}
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info Card */}
          <motion.div
            variants={itemVariants}
            className="order-first lg:order-last"
          >
            <div className="card-animated p-6 text-center h-full flex flex-col justify-between">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-secondary to-accent p-1">
                  <img
                    src="/images/profile-about.png"
                    alt="Profile"
                    className="w-full h-full rounded-full object-cover bg-primary"
                    onError={(e) => {
                      e.target.src = "/profile.jpg"; // Fallback to existing image
                    }}
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">Let's Work Together</h3>
                <p className="text-textPrimary/80 text-sm mb-4">
                  Ready to bring your ideas to life? I'm here to help you create amazing digital experiences.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-center gap-2 p-3 bg-primary/20 rounded-lg hover:bg-primary/30 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-xs">Quick Response</span>
                </div>

                <div className="flex items-center justify-center gap-2 p-3 bg-primary/20 rounded-lg hover:bg-primary/30 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs">Quality Assured</span>
                </div>

                <div className="flex items-center justify-center gap-2 p-3 bg-primary/20 rounded-lg hover:bg-primary/30 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="text-xs">Fast Delivery</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

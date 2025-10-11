import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Blog = () => {
  const [ref, isVisible] = useScrollAnimation();

  const blogPosts = [
    {
      id: 1,
      title: "Getting Started with Laravel 11",
      excerpt: "Explore the new features and improvements in Laravel 11, including enhanced performance and developer experience.",
      category: "Laravel",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "/images/blog/laravel-11.jpg",
      slug: "getting-started-with-laravel-11"
    },
    {
      id: 2,
      title: "React Performance Optimization Techniques",
      excerpt: "Learn advanced techniques to optimize your React applications for better performance and user experience.",
      category: "React",
      date: "2024-01-10",
      readTime: "8 min read",
      image: "/images/blog/react-performance.jpg",
      slug: "react-performance-optimization"
    },
    {
      id: 3,
      title: "Building Cross-Platform Apps with Flutter",
      excerpt: "Discover how to create beautiful, native mobile applications using Flutter's powerful framework.",
      category: "Flutter",
      date: "2024-01-05",
      readTime: "6 min read",
      image: "/images/blog/flutter-apps.jpg",
      slug: "building-cross-platform-flutter"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-20"
    >
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              My <span className="text-accent">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl text-textPrimary/80 max-w-3xl mx-auto">
              Thoughts, tutorials, and insights about modern web development,
              technology trends, and software engineering best practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="card-animated group cursor-pointer"
              >
                <div className="project-card-image">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
                    <span className="text-4xl opacity-50">
                      {post.category === 'Laravel' ? '🐘' :
                       post.category === 'React' ? '⚛️' : '📱'}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="project-card-content">
                  <h3 className="project-card-title group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>

                  <p className="project-card-description">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-textPrimary/60 mb-4">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <div className="project-card-links">
                    <a
                      href={`/blog/${post.slug}`}
                      className="project-link group-hover:text-accent transition-colors"
                    >
                      Read More →
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Coming Soon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <div className="card p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-heading font-bold mb-4 text-accent">
                More Content Coming Soon
              </h3>
              <p className="text-textPrimary/80 mb-6">
                I'm constantly learning and sharing new insights. Subscribe to stay updated
                with the latest posts about web development, technology trends, and more.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary"
              >
                Subscribe to Updates
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Blog;

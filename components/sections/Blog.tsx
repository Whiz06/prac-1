'use client'

import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'

const Blog = () => {
  const posts = [
    {
      title: 'Getting Started with Next.js 14: App Router Guide',
      excerpt: 'A comprehensive guide to understanding and implementing the new App Router in Next.js 14 with real-world examples.',
      date: 'March 15, 2024',
      category: 'Tutorial',
      readTime: '8 min read',
    },
    {
      title: 'Mastering Framer Motion: Advanced Animations',
      excerpt: 'Learn how to create stunning animations and interactive UI elements using Framer Motion in your React applications.',
      date: 'March 10, 2024',
      category: 'Tutorial',
      readTime: '10 min read',
    },
    {
      title: 'Building Scalable APIs with Node.js',
      excerpt: 'Best practices and patterns for building scalable, maintainable APIs using Node.js and Express.',
      date: 'March 5, 2024',
      category: 'Backend',
      readTime: '12 min read',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="blog" className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Latest <span className="gradient-text">Articles</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Sharing insights and knowledge about web development and technology
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {posts.map((post, idx) => (
            <motion.article
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(0, 212, 255, 0.1)' }}
              className="glass rounded-xl p-6 backdrop-blur-md cursor-pointer group"
            >
              {/* Category Badge */}
              <div className="inline-block mb-4">
                <span className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs text-accent font-semibold">
                  {post.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors line-clamp-2">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                {post.excerpt}
              </p>

              {/* Meta Information */}
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 pb-4 border-b border-accent/10">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  {post.date}
                </div>
                <span>{post.readTime}</span>
              </div>

              {/* Read More Link */}
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 text-accent font-semibold group-hover:gap-4 transition-all"
              >
                Read Article
                <ArrowRight size={18} />
              </motion.div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Articles Button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent/10 transition-all"
          >
            View All Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Blog

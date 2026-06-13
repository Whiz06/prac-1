'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'AI-Powered Chat Application',
      description: 'A real-time chat application with AI assistance powered by OpenAI. Features include message history, user authentication, and instant notifications.',
      image: '🤖',
      tags: ['Next.js', 'WebSocket', 'AI', 'Tailwind CSS'],
      links: {
        demo: '#',
        github: '#',
      },
    },
    {
      title: 'E-commerce Platform',
      description: 'Full-featured e-commerce platform with product catalog, shopping cart, payment integration, and admin dashboard for inventory management.',
      image: '🛒',
      tags: ['React', 'Node.js', 'Stripe', 'MongoDB'],
      links: {
        demo: '#',
        github: '#',
      },
    },
    {
      title: 'Project Management Dashboard',
      description: 'Collaborative project management tool with real-time updates, task tracking, team collaboration features, and advanced analytics.',
      image: '📊',
      tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
      links: {
        demo: '#',
        github: '#',
      },
    },
    {
      title: 'Social Media Analytics',
      description: 'Advanced analytics dashboard for tracking social media metrics. Features data visualization, trend analysis, and automated reporting.',
      image: '📈',
      tags: ['React', 'D3.js', 'Chart.js', 'AWS'],
      links: {
        demo: '#',
        github: '#',
      },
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
    <section id="projects" className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Showcasing some of my recent work and technical achievements
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group glass rounded-xl overflow-hidden backdrop-blur-md hover:bg-accent/5 transition-all duration-300"
            >
              {/* Image Section */}
              <div className="relative h-48 bg-gradient-to-br from-accent/10 to-accentSecond/10 flex items-center justify-center overflow-hidden">
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="text-8xl opacity-30 group-hover:opacity-50 transition-opacity"
                >
                  {project.image}
                </motion.div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between p-4">
                  <div />
                  <div className="flex gap-3">
                    <motion.a
                      href={project.links.demo}
                      whileHover={{ scale: 1.1 }}
                      className="p-2 bg-accent rounded-full text-dark hover:bg-accentSecond transition-colors"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                    <motion.a
                      href={project.links.github}
                      whileHover={{ scale: 1.1 }}
                      className="p-2 bg-accent rounded-full text-dark hover:bg-accentSecond transition-colors"
                    >
                      <Github size={20} />
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <motion.span
                      key={tagIdx}
                      whileHover={{ scale: 1.05 }}
                      className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs text-accent"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

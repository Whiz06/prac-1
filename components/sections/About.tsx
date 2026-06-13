'use client'

import { motion } from 'framer-motion'

const About = () => {
  const items = [
    { number: '5+', label: 'Years Experience' },
    { number: '50+', label: 'Projects Completed' },
    { number: '100%', label: 'Client Satisfaction' },
  ]

  return (
    <section id="about" className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 backdrop-blur-xl">
              <div className="bg-gradient-to-br from-accent to-accentSecond rounded-xl h-96 flex items-center justify-center text-6xl opacity-50">
                👨‍💻
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-5xl md:text-6xl font-bold">
              About <span className="gradient-text">Me</span>
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate full-stack developer with a keen eye for design and a deep love for creating seamless digital experiences. With expertise in modern web technologies and a track record of delivering innovative solutions, I help businesses transform their ideas into reality.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sharing knowledge with the developer community. I believe in the power of clean code, intuitive design, and continuous learning.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {items.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass rounded-lg p-4 text-center backdrop-blur-md"
                >
                  <div className="text-3xl font-bold gradient-text">{item.number}</div>
                  <div className="text-sm text-gray-400 mt-2">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

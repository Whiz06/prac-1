'use client'

import { motion } from 'framer-motion'

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Developer',
      company: 'Tech Company Inc.',
      period: '2023 - Present',
      description: 'Leading frontend development initiatives and mentoring junior developers. Architected scalable applications using Next.js and TypeScript.',
      skills: ['Next.js', 'React', 'TypeScript', 'Leadership'],
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Solutions',
      period: '2021 - 2023',
      description: 'Developed full-stack web applications with React and Node.js. Improved application performance by 40% through optimization.',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    },
    {
      title: 'Junior Developer',
      company: 'StartUp Labs',
      period: '2020 - 2021',
      description: 'Built responsive web applications and collaborated with design teams. Learned and implemented modern web development practices.',
      skills: ['JavaScript', 'React', 'CSS', 'Git'],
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline line */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accentSecond md:hidden" />

              {/* Card */}
              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="glass rounded-xl p-6 md:p-8 backdrop-blur-md border-l-4 border-accent"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                    <p className="text-lg text-accent font-semibold">{exp.company}</p>
                    <p className="text-sm text-gray-400 mt-1">{exp.period}</p>
                  </div>
                  <div className="text-sm text-gray-400 md:text-right">{exp.period}</div>
                </div>

                <p className="text-gray-300 mt-4 leading-relaxed">{exp.description}</p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill, skillIdx) => (
                    <motion.span
                      key={skillIdx}
                      whileHover={{ scale: 1.1 }}
                      className="inline-block px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs text-accent"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Experience

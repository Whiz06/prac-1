'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useState } from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechVentures',
      content: 'Working with this developer was a game-changer for our startup. The attention to detail and innovative solutions exceeded our expectations.',
      rating: 5,
      image: '👩‍💼',
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager, Digital Corp',
      content: 'Exceptional technical skills combined with great communication. The project was delivered on time and with outstanding quality.',
      rating: 5,
      image: '👨‍💼',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, Creative Studios',
      content: 'I was impressed by the depth of knowledge and ability to translate complex requirements into elegant solutions.',
      rating: 5,
      image: '👩‍🔬',
    },
  ]

  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="testimonials" className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Client <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            What my clients and colleagues say about working together
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-8 md:p-12 backdrop-blur-md"
          >
            {/* Stars */}
            <div className="flex gap-2 mb-6">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} size={20} className="fill-accent text-accent" />
              ))}
            </div>

            {/* Quote */}
            <p className="text-xl md:text-2xl text-white font-light mb-8 leading-relaxed">
              "{testimonials[activeIndex].content}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="text-5xl">{testimonials[activeIndex].image}</div>
              <div>
                <p className="text-white font-semibold">{testimonials[activeIndex].name}</p>
                <p className="text-accent">{testimonials[activeIndex].role}</p>
              </div>
            </div>
          </motion.div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'bg-accent w-8'
                    : 'bg-accent/30 hover:bg-accent/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

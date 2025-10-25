'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold mb-8 text-center gradient-text"
      >
        About Sweet Delights
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop"
              alt="Bakery interior"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Founded in 2010, Sweet Delights has been bringing joy to celebrations for over a decade.
              What started as a small family bakery has grown into a beloved local institution, known
              for our commitment to quality, creativity, and customer satisfaction.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Every cake we create is made with premium ingredients and meticulous attention to detail.
              Our talented team of pastry chefs combines traditional techniques with modern innovation
              to create stunning, delicious cakes that make your special moments even more memorable.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          {
            title: 'Quality Ingredients',
            description: 'We use only the finest, freshest ingredients in all our cakes.',
          },
          {
            title: 'Custom Designs',
            description: 'Every cake can be customized to match your vision perfectly.',
          },
          {
            title: 'Expert Bakers',
            description: 'Our team has decades of combined experience in pastry arts.',
          },
        ].map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card text-center"
          >
            <h3 className="text-xl font-bold mb-3 gradient-text">{feature.title}</h3>
            <p className="text-gray-700">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

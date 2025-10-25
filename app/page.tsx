'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star } from '@/components/Icons'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    text: 'The most delicious cake I have ever tasted! Perfect for my daughters birthday.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'Outstanding service and quality. The custom design exceeded our expectations!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
  },
  {
    id: 3,
    name: 'Emily Davis',
    rating: 5,
    text: 'Beautiful presentation and amazing taste. Will definitely order again!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
  }
]

const featuredCakes = [
  {
    id: 1,
    name: 'Chocolate Dream',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Strawberry Delight',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Vanilla Classic',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b80d34?w=400&h=400&fit=crop'
  }
]

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1920&h=1080&fit=crop"
            alt="Beautiful cakes"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-pastel-pink/70 to-pastel-purple/70" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Sweet Delights Await
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow">
            Handcrafted cakes made with love for every special occasion
          </p>
          <Link href="/catalog" className="btn-primary inline-block text-lg">
            Browse Cakes
          </Link>
        </motion.div>
      </section>

      {/* Featured Cakes */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text"
        >
          Featured Cakes
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCakes.map((cake, index) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card group cursor-pointer"
            >
              <Link href={`/cakes/${cake.id}`}>
                <div className="relative h-64 mb-4 overflow-hidden rounded-xl">
                  <Image
                    src={cake.image}
                    alt={cake.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-2">{cake.name}</h3>
                <p className="text-2xl font-bold text-pastel-purple">${cake.price}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/catalog" className="btn-secondary inline-block">
            View All Cakes
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text">
            What Our Customers Say
          </h2>

          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="card text-center max-w-2xl mx-auto"
          >
            <div className="relative w-24 h-24 mx-auto mb-6">
              <Image
                src={testimonials[currentTestimonial].image}
                alt={testimonials[currentTestimonial].name}
                fill
                className="rounded-full object-cover"
              />
            </div>

            <div className="flex justify-center mb-4">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>

            <p className="text-lg md:text-xl text-gray-700 mb-4 italic">
              &quot;{testimonials[currentTestimonial].text}&quot;
            </p>

            <p className="font-semibold text-pastel-purple">
              {testimonials[currentTestimonial].name}
            </p>
          </motion.div>

          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-pastel-purple w-8' : 'bg-gray-300'
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="card text-center bg-gradient-to-r from-pastel-pink to-pastel-purple text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Order Your Dream Cake?
          </h2>
          <p className="text-lg md:text-xl mb-8">
            Custom designs available for all occasions
          </p>
          <Link href="/catalog" className="btn-secondary bg-white text-pastel-purple hover:bg-gray-100 inline-block">
            Start Shopping
          </Link>
        </motion.div>
      </section>
    </div>
  )
}

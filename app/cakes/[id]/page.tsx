'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { useCartStore } from '@/store/cartStore'
import { mockCakes, mockReviews } from '@/lib/api'
import { Star, ChevronLeft, ChevronRight } from '@/components/Icons'

export default function CakeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addItem } = useCartStore()

  const cake = mockCakes.find((c) => c.id === Number(params.id))
  const reviews = mockReviews.filter((r) => r.cakeId === Number(params.id))
  const relatedCakes = mockCakes.filter((c) => c.id !== Number(params.id) && c.category === cake?.category).slice(0, 3)

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState(cake?.sizes[0] || '')
  const [selectedFrosting, setSelectedFrosting] = useState(cake?.frostings[0] || '')
  const [customMessage, setCustomMessage] = useState('')
  const [quantity, setQuantity] = useState(1)

  if (!cake) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Cake not found</h1>
        <Link href="/catalog" className="btn-primary">
          Back to Catalog
        </Link>
      </div>
    )
  }

  const images = cake.images || [cake.image]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleAddToCart = () => {
    addItem({
      id: cake.id,
      name: cake.name,
      price: cake.price,
      quantity,
      size: selectedSize,
      frosting: selectedFrosting,
      customMessage,
      image: cake.image,
    })
    toast.success('Added to cart!')
  }

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 5

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <Link href="/catalog" className="inline-flex items-center text-pastel-purple hover:text-pastel-pink mb-6 transition-colors">
        <ChevronLeft className="w-5 h-5" />
        Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div>
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden mb-4">
            <Image
              src={images[currentImageIndex]}
              alt={cake.name}
              fill
              className="object-cover"
              priority
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative h-20 w-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                    index === currentImageIndex ? 'border-pastel-purple' : 'border-gray-200'
                  }`}
                >
                  <Image src={img} alt={`${cake.name} ${index + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">{cake.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-gray-600">({reviews.length} reviews)</span>
          </div>

          <p className="text-3xl font-bold text-pastel-purple mb-6">${cake.price}</p>

          <p className="text-gray-700 mb-8 leading-relaxed">{cake.description}</p>

          {/* Size Selection */}
          <div className="mb-6">
            <label className="block font-semibold mb-3">Size</label>
            <div className="flex gap-3">
              {cake.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-3 rounded-lg border-2 transition-colors font-medium ${
                    selectedSize === size
                      ? 'border-pastel-purple bg-pastel-purple text-white'
                      : 'border-gray-200 hover:border-pastel-purple'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Frosting Selection */}
          <div className="mb-6">
            <label className="block font-semibold mb-3">Frosting</label>
            <select
              value={selectedFrosting}
              onChange={(e) => setSelectedFrosting(e.target.value)}
              className="input-field"
            >
              {cake.frostings.map((frosting) => (
                <option key={frosting} value={frosting}>
                  {frosting}
                </option>
              ))}
            </select>
          </div>

          {/* Custom Message */}
          <div className="mb-6">
            <label className="block font-semibold mb-3">Custom Message (Optional)</label>
            <input
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="e.g., Happy Birthday John!"
              className="input-field"
              maxLength={50}
            />
            <p className="text-sm text-gray-500 mt-1">{customMessage.length}/50 characters</p>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <label className="block font-semibold mb-3">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-full border-2 border-gray-200 hover:border-pastel-purple transition-colors font-semibold"
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-full border-2 border-gray-200 hover:border-pastel-purple transition-colors font-semibold"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button onClick={handleAddToCart} className="btn-primary w-full text-lg py-4">
            Add to Cart - ${(cake.price * quantity).toFixed(2)}
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      {reviews.length > 0 && (
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 gradient-text">Customer Reviews</h2>
          <div className="space-y-6">
            {reviews.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-semibold">{review.userName}</span>
                      <span className="text-gray-500 text-sm">{review.date}</span>
                    </div>
                    <div className="flex mb-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Related Cakes */}
      {relatedCakes.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold mb-8 gradient-text">You May Also Like</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCakes.map((relatedCake) => (
              <motion.div
                key={relatedCake.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card group cursor-pointer"
              >
                <Link href={`/cakes/${relatedCake.id}`}>
                  <div className="relative h-48 mb-4 overflow-hidden rounded-xl">
                    <Image
                      src={relatedCake.image}
                      alt={relatedCake.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{relatedCake.name}</h3>
                  <p className="text-2xl font-bold text-pastel-purple">${relatedCake.price}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

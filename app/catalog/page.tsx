'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Filter, Search } from '@/components/Icons'
import { mockCakes } from '@/lib/api'

const categories = ['All', 'Chocolate', 'Vanilla', 'Fruit', 'Red Velvet', 'Specialty']
const occasions = ['All', 'Birthday', 'Wedding', 'Anniversary', 'Any']
const priceRanges = ['All', 'Under $40', '$40-$45', '$45-$50', 'Over $50']

export default function CatalogPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedOccasion, setSelectedOccasion] = useState('All')
  const [selectedPriceRange, setSelectedPriceRange] = useState('All')
  const [sortBy, setSortBy] = useState('name')
  const [showFilters, setShowFilters] = useState(false)

  const filteredCakes = useMemo(() => {
    let filtered = mockCakes.filter((cake) => {
      const matchesSearch = cake.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          cake.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || cake.category === selectedCategory
      const matchesOccasion = selectedOccasion === 'All' || cake.occasion === selectedOccasion

      let matchesPrice = true
      if (selectedPriceRange !== 'All') {
        if (selectedPriceRange === 'Under $40') matchesPrice = cake.price < 40
        else if (selectedPriceRange === '$40-$45') matchesPrice = cake.price >= 40 && cake.price < 45
        else if (selectedPriceRange === '$45-$50') matchesPrice = cake.price >= 45 && cake.price < 50
        else if (selectedPriceRange === 'Over $50') matchesPrice = cake.price >= 50
      }

      return matchesSearch && matchesCategory && matchesOccasion && matchesPrice
    })

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return 0
    })

    return filtered
  }, [searchTerm, selectedCategory, selectedOccasion, selectedPriceRange, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-8 gradient-text"
      >
        Our Cake Collection
      </motion.h1>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for cakes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-12 w-full"
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-64">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden w-full btn-secondary mb-4 flex items-center justify-center gap-2"
          >
            <Filter className="w-5 h-5" />
            Filters
          </button>

          <div className={`${showFilters ? 'block' : 'hidden'} lg:block space-y-6`}>
            {/* Category Filter */}
            <div className="card">
              <h3 className="font-semibold mb-4 text-lg">Category</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                      className="w-4 h-4 text-pastel-purple focus:ring-pastel-purple"
                    />
                    <span className="text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Occasion Filter */}
            <div className="card">
              <h3 className="font-semibold mb-4 text-lg">Occasion</h3>
              <div className="space-y-2">
                {occasions.map((occasion) => (
                  <label key={occasion} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="occasion"
                      checked={selectedOccasion === occasion}
                      onChange={() => setSelectedOccasion(occasion)}
                      className="w-4 h-4 text-pastel-purple focus:ring-pastel-purple"
                    />
                    <span className="text-sm">{occasion}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="card">
              <h3 className="font-semibold mb-4 text-lg">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <label key={range} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priceRange"
                      checked={selectedPriceRange === range}
                      onChange={() => setSelectedPriceRange(range)}
                      className="w-4 h-4 text-pastel-purple focus:ring-pastel-purple"
                    />
                    <span className="text-sm">{range}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Sort Options */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              Showing {filteredCakes.length} {filteredCakes.length === 1 ? 'cake' : 'cakes'}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-pastel-purple focus:outline-none"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Cake Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCakes.map((cake, index) => (
              <motion.div
                key={cake.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="card group cursor-pointer"
              >
                <Link href={`/cakes/${cake.id}`}>
                  <div className="relative h-56 mb-4 overflow-hidden rounded-xl">
                    <Image
                      src={cake.image}
                      alt={cake.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{cake.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{cake.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-pastel-purple">${cake.price}</span>
                    <span className="text-sm text-gray-500">{cake.category}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredCakes.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600">No cakes found matching your criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                  setSelectedOccasion('All')
                  setSelectedPriceRange('All')
                }}
                className="btn-primary mt-4"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

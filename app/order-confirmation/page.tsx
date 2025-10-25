'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export default function OrderConfirmationPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card"
      >
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-4xl font-bold mb-4 gradient-text">Order Confirmed!</h1>
        <p className="text-xl text-gray-700 mb-8">
          Thank you for your order. We&apos;ll send you a confirmation email shortly.
        </p>

        <div className="bg-pastel-blue/20 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Order Details</h2>
          <div className="space-y-2 text-left">
            <div className="flex justify-between">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-semibold">ORD-{Date.now().toString().slice(-6)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Delivery:</span>
              <span className="font-semibold">5-7 business days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-semibold text-green-600">Processing</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/account" className="btn-primary">
            View Order Status
          </Link>
          <Link href="/catalog" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

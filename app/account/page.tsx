'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'

const mockOrders = [
  {
    id: 'ORD-001',
    date: '2024-01-20',
    total: 94.32,
    status: 'Delivered',
    items: [
      { name: 'Chocolate Dream', quantity: 2 },
    ],
  },
  {
    id: 'ORD-002',
    date: '2024-01-15',
    total: 56.78,
    status: 'In Transit',
    items: [
      { name: 'Strawberry Delight', quantity: 1 },
    ],
  },
]

export default function AccountPage() {
  const router = useRouter()
  const { user } = useAuthStore()

  useEffect(() => {
    if (!user) {
      router.push('/login')
    }
  }, [user, router])

  if (!user) return null

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold mb-8 gradient-text"
      >
        My Account
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Name</label>
                <p className="font-semibold">{user.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <p className="font-semibold">{user.email}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600">Account Type</label>
                <p className="font-semibold">{user.role}</p>
              </div>
            </div>
            <button className="btn-secondary w-full mt-6">
              Edit Profile
            </button>
          </div>

          <div className="card mt-6">
            <h3 className="text-xl font-bold mb-4">Saved Addresses</h3>
            <p className="text-gray-600 mb-4">123 Main St, New York, NY 10001</p>
            <button className="btn-secondary w-full">
              Manage Addresses
            </button>
          </div>
        </motion.div>

        {/* Order History */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2"
        >
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Order History</h2>

            <div className="space-y-4">
              {mockOrders.map((order) => (
                <div key={order.id} className="border-2 border-gray-200 rounded-xl p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-lg">{order.id}</h3>
                      <p className="text-gray-600 text-sm">{order.date}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="mb-4">
                    {order.items.map((item, idx) => (
                      <p key={idx} className="text-gray-700">
                        {item.name} × {item.quantity}
                      </p>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200">
                    <span className="font-bold text-pastel-purple text-xl">
                      ${order.total.toFixed(2)}
                    </span>
                    <button className="btn-secondary py-2 px-6">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

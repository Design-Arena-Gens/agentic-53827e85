'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/authStore'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const salesData = [
  { month: 'Jan', sales: 4500 },
  { month: 'Feb', sales: 5200 },
  { month: 'Mar', sales: 4800 },
  { month: 'Apr', sales: 6100 },
  { month: 'May', sales: 7300 },
  { month: 'Jun', sales: 8200 },
]

const categoryData = [
  { name: 'Chocolate', value: 35 },
  { name: 'Vanilla', value: 25 },
  { name: 'Fruit', value: 20 },
  { name: 'Red Velvet', value: 15 },
  { name: 'Specialty', value: 5 },
]

const COLORS = ['#F8BBD0', '#E1BEE7', '#BBDEFB', '#FFCCBC', '#FFF8E1']

const mockOrders = [
  { id: 'ORD-105', customer: 'Sarah Johnson', total: 94.32, status: 'Processing', date: '2024-01-25' },
  { id: 'ORD-104', customer: 'Michael Chen', total: 56.78, status: 'Shipped', date: '2024-01-24' },
  { id: 'ORD-103', customer: 'Emily Davis', total: 123.45, status: 'Delivered', date: '2024-01-23' },
]

export default function AdminPage() {
  const router = useRouter()
  const { user } = useAuthStore()
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') {
      router.push('/')
    }
  }, [user, router])

  if (!user || user.role !== 'ADMIN') return null

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold mb-8 gradient-text"
      >
        Admin Dashboard
      </motion.h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 overflow-x-auto">
        {['dashboard', 'cakes', 'orders', 'customers'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-full font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab
                ? 'bg-gradient-to-r from-pastel-pink to-pastel-purple text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Sales', value: '$36,100', change: '+12%' },
              { label: 'Orders', value: '248', change: '+8%' },
              { label: 'Customers', value: '1,234', change: '+15%' },
              { label: 'Products', value: '42', change: '+2%' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card"
              >
                <h3 className="text-gray-600 mb-2">{stat.label}</h3>
                <p className="text-3xl font-bold text-pastel-purple mb-1">{stat.value}</p>
                <p className="text-sm text-green-600 font-semibold">{stat.change} this month</p>
              </motion.div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <h2 className="text-2xl font-bold mb-6">Sales Overview</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sales" fill="#E1BEE7" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <h2 className="text-2xl font-bold mb-6">Sales by Category</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b-2 border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-left py-3 px-4">Total</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map((order) => (
                    <tr key={order.id} className="border-b border-gray-100">
                      <td className="py-4 px-4 font-semibold">{order.id}</td>
                      <td className="py-4 px-4">{order.customer}</td>
                      <td className="py-4 px-4">{order.date}</td>
                      <td className="py-4 px-4 font-semibold">${order.total}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button className="text-pastel-purple hover:text-pastel-pink font-semibold">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      )}

      {/* Cakes Management Tab */}
      {activeTab === 'cakes' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Cake Inventory</h2>
            <button className="btn-primary">Add New Cake</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-left py-3 px-4">Price</th>
                  <th className="text-left py-3 px-4">Stock</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-4 font-semibold">Chocolate Dream</td>
                  <td className="py-4 px-4">Chocolate</td>
                  <td className="py-4 px-4">$45.99</td>
                  <td className="py-4 px-4">In Stock</td>
                  <td className="py-4 px-4">
                    <button className="text-pastel-purple hover:text-pastel-pink font-semibold mr-4">
                      Edit
                    </button>
                    <button className="text-red-500 hover:text-red-700 font-semibold">
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Orders Management Tab */}
      {activeTab === 'orders' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card"
        >
          <h2 className="text-2xl font-bold mb-6">Order Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4">Order ID</th>
                  <th className="text-left py-3 px-4">Customer</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Total</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-100">
                    <td className="py-4 px-4 font-semibold">{order.id}</td>
                    <td className="py-4 px-4">{order.customer}</td>
                    <td className="py-4 px-4">{order.date}</td>
                    <td className="py-4 px-4 font-semibold">${order.total}</td>
                    <td className="py-4 px-4">
                      <select className="px-3 py-1 rounded-lg border-2 border-gray-200 focus:border-pastel-purple focus:outline-none">
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                      </select>
                    </td>
                    <td className="py-4 px-4">
                      <button className="text-pastel-purple hover:text-pastel-pink font-semibold">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Customers Tab */}
      {activeTab === 'customers' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card"
        >
          <h2 className="text-2xl font-bold mb-6">Customer Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b-2 border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Orders</th>
                  <th className="text-left py-3 px-4">Total Spent</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-4 px-4 font-semibold">Sarah Johnson</td>
                  <td className="py-4 px-4">sarah@example.com</td>
                  <td className="py-4 px-4">8</td>
                  <td className="py-4 px-4 font-semibold">$456.78</td>
                  <td className="py-4 px-4">
                    <button className="text-pastel-purple hover:text-pastel-pink font-semibold">
                      View Profile
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  )
}

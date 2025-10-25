'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { useCartStore } from '@/store/cartStore'
import { useAuthStore } from '@/store/authStore'

interface CheckoutForm {
  email: string
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  shippingMethod: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const { user } = useAuthStore()
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [mounted, setMounted] = useState(false)

  const { register, handleSubmit, formState: { errors }, watch } = useForm<CheckoutForm>({
    defaultValues: {
      email: user?.email || '',
      shippingMethod: 'standard',
    }
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const subtotal = total()
  const shippingMethod = watch('shippingMethod')
  const shipping = shippingMethod === 'express' ? 20 : 10
  const tax = subtotal * 0.08
  const totalAmount = subtotal + shipping + tax

  if (!mounted) {
    return <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">Loading...</div>
  }

  if (items.length === 0) {
    router.push('/cart')
    return null
  }

  const onSubmit = async (data: CheckoutForm) => {
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      clearCart()
      toast.success('Order placed successfully!')
      router.push('/order-confirmation')
      setIsProcessing(false)
    }, 2000)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold mb-8 gradient-text"
      >
        Checkout
      </motion.h1>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex items-center gap-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  step >= s ? 'bg-pastel-purple text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-1 ${step > s ? 'bg-pastel-purple' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Steps */}
          <div className="lg:col-span-2 space-y-8">
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card"
              >
                <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      {...register('email', { required: 'Email is required' })}
                      className="input-field"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">First Name</label>
                      <input
                        type="text"
                        {...register('firstName', { required: 'First name is required' })}
                        className="input-field"
                      />
                      {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">Last Name</label>
                      <input
                        type="text"
                        {...register('lastName', { required: 'Last name is required' })}
                        className="input-field"
                      />
                      {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">Address</label>
                    <input
                      type="text"
                      {...register('address', { required: 'Address is required' })}
                      className="input-field"
                      placeholder="123 Main St"
                    />
                    {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>}
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">City</label>
                      <input
                        type="text"
                        {...register('city', { required: 'City is required' })}
                        className="input-field"
                      />
                      {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">State</label>
                      <input
                        type="text"
                        {...register('state', { required: 'State is required' })}
                        className="input-field"
                      />
                      {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>}
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">ZIP Code</label>
                      <input
                        type="text"
                        {...register('zipCode', { required: 'ZIP code is required' })}
                        className="input-field"
                      />
                      {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      {...register('phone', { required: 'Phone is required' })}
                      className="input-field"
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-primary w-full mt-6"
                >
                  Continue to Shipping Method
                </button>
              </motion.div>
            )}

            {/* Step 2: Shipping Method */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card"
              >
                <h2 className="text-2xl font-bold mb-6">Shipping Method</h2>

                <div className="space-y-4">
                  <label className="card border-2 border-gray-200 cursor-pointer hover:border-pastel-purple transition-colors flex items-center gap-4 p-4">
                    <input
                      type="radio"
                      value="standard"
                      {...register('shippingMethod')}
                      className="w-5 h-5"
                    />
                    <div className="flex-1">
                      <div className="font-semibold">Standard Shipping</div>
                      <div className="text-sm text-gray-600">5-7 business days</div>
                    </div>
                    <div className="font-bold">$10.00</div>
                  </label>

                  <label className="card border-2 border-gray-200 cursor-pointer hover:border-pastel-purple transition-colors flex items-center gap-4 p-4">
                    <input
                      type="radio"
                      value="express"
                      {...register('shippingMethod')}
                      className="w-5 h-5"
                    />
                    <div className="flex-1">
                      <div className="font-semibold">Express Shipping</div>
                      <div className="text-sm text-gray-600">2-3 business days</div>
                    </div>
                    <div className="font-bold">$20.00</div>
                  </label>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-secondary flex-1"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="btn-primary flex-1"
                  >
                    Continue to Payment
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="card"
              >
                <h2 className="text-2xl font-bold mb-6">Payment Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block font-semibold mb-2">Card Number</label>
                    <input
                      type="text"
                      {...register('cardNumber', { required: 'Card number is required' })}
                      className="input-field"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                    {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold mb-2">Expiry Date</label>
                      <input
                        type="text"
                        {...register('cardExpiry', { required: 'Expiry date is required' })}
                        className="input-field"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                      {errors.cardExpiry && <p className="text-red-500 text-sm mt-1">{errors.cardExpiry.message}</p>}
                    </div>
                    <div>
                      <label className="block font-semibold mb-2">CVC</label>
                      <input
                        type="text"
                        {...register('cardCvc', { required: 'CVC is required' })}
                        className="input-field"
                        placeholder="123"
                        maxLength={4}
                      />
                      {errors.cardCvc && <p className="text-red-500 text-sm mt-1">{errors.cardCvc.message}</p>}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-secondary flex-1"
                    disabled={isProcessing}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing...' : 'Place Order'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="card sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {items.map((item, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="text-sm flex-1">
                      <div className="font-semibold">{item.name}</div>
                      <div className="text-gray-600">{item.size} • {item.frosting}</div>
                      <div className="text-gray-600">Qty: {item.quantity}</div>
                    </div>
                    <div className="font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="border-t-2 border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (8%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-3 flex justify-between text-xl">
                  <span className="font-bold">Total</span>
                  <span className="font-bold text-pastel-purple">${totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </form>
    </div>
  )
}

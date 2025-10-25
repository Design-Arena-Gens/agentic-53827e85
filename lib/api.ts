import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const authStorage = localStorage.getItem('auth-storage')
    if (authStorage) {
      const { state } = JSON.parse(authStorage)
      if (state?.token) {
        config.headers.Authorization = `Bearer ${state.token}`
      }
    }
  }
  return config
})

// Mock data for demo purposes (since backend might not be running)
export const mockCakes = [
  {
    id: 1,
    name: 'Chocolate Dream',
    description: 'Rich chocolate layers with silky ganache frosting',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    category: 'Chocolate',
    occasion: 'Birthday',
    dietary: [],
    images: [
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
      'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800',
    ],
    sizes: ['6 inch', '8 inch', '10 inch'],
    frostings: ['Chocolate Ganache', 'Cream Cheese', 'Buttercream'],
  },
  {
    id: 2,
    name: 'Strawberry Delight',
    description: 'Fresh strawberries and vanilla cream',
    price: 42.99,
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800',
    category: 'Fruit',
    occasion: 'Wedding',
    dietary: [],
    images: [
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800',
      'https://images.unsplash.com/photo-1588195538326-c5b1e5b80d34?w=800',
    ],
    sizes: ['6 inch', '8 inch', '10 inch'],
    frostings: ['Whipped Cream', 'Cream Cheese', 'Buttercream'],
  },
  {
    id: 3,
    name: 'Vanilla Classic',
    description: 'Traditional vanilla cake with smooth buttercream',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e5b80d34?w=800',
    category: 'Vanilla',
    occasion: 'Birthday',
    dietary: [],
    images: [
      'https://images.unsplash.com/photo-1588195538326-c5b1e5b80d34?w=800',
      'https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800',
    ],
    sizes: ['6 inch', '8 inch', '10 inch'],
    frostings: ['Buttercream', 'Cream Cheese', 'Fondant'],
  },
  {
    id: 4,
    name: 'Red Velvet Romance',
    description: 'Classic red velvet with cream cheese frosting',
    price: 48.99,
    image: 'https://images.unsplash.com/photo-1586985289906-406988974504?w=800',
    category: 'Red Velvet',
    occasion: 'Anniversary',
    dietary: [],
    images: [
      'https://images.unsplash.com/photo-1586985289906-406988974504?w=800',
    ],
    sizes: ['6 inch', '8 inch', '10 inch'],
    frostings: ['Cream Cheese', 'Buttercream'],
  },
  {
    id: 5,
    name: 'Lemon Bliss',
    description: 'Zesty lemon cake with tangy lemon curd',
    price: 41.99,
    image: 'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=800',
    category: 'Fruit',
    occasion: 'Any',
    dietary: [],
    images: [
      'https://images.unsplash.com/photo-1519915212116-7cfef71f1d3e?w=800',
    ],
    sizes: ['6 inch', '8 inch', '10 inch'],
    frostings: ['Lemon Buttercream', 'Cream Cheese', 'Whipped Cream'],
  },
  {
    id: 6,
    name: 'Carrot Cake Delight',
    description: 'Moist carrot cake with walnuts and cream cheese frosting',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800',
    category: 'Specialty',
    occasion: 'Any',
    dietary: [],
    images: [
      'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800',
    ],
    sizes: ['6 inch', '8 inch', '10 inch'],
    frostings: ['Cream Cheese', 'Buttercream'],
  },
]

export const mockReviews = [
  {
    id: 1,
    cakeId: 1,
    userName: 'Sarah Johnson',
    rating: 5,
    comment: 'Absolutely delicious! The chocolate was so rich and moist.',
    date: '2024-01-15',
  },
  {
    id: 2,
    cakeId: 1,
    userName: 'Michael Chen',
    rating: 5,
    comment: 'Best chocolate cake I have ever had. Will order again!',
    date: '2024-01-20',
  },
]

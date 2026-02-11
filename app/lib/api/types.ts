export interface Menu {
  id: string
  name: string
  price: number
  category: string
  description?: string
  image?: string
  available: boolean
  createdAt?: string
  updatedAt?: string
}

export interface Order {
  id: string
  orderNumber: string
  tableNumber: number | null
  customerName?: string
  items: OrderItem[]
  subtotal: number
  tax: number
  total: number
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled'
  paymentStatus: 'unpaid' | 'paid'
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  id: string
  menuId: string
  menuName: string
  quantity: number
  price: number
  notes?: string
}

export interface QueueItem {
  orderNumber: string
  tableNumber: number | null
  status: 'preparing' | 'ready'
  items: { name: string; quantity: number }[]
  createdAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}
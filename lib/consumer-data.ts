export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled"

export interface OrderItem {
  id: string
  productName: string
  quantity: number
  unit: string
  price: number
  seller: string
}

export interface Order {
  id: string
  orderDate: Date
  items: OrderItem[]
  totalAmount: number
  status: OrderStatus
  deliveryDate?: Date
  trackingId: string
  farmOrigin: string
}

export interface Favorite {
  id: string
  productName: string
  seller: string
  price: number
  category: string
}

export const mockOrders: Order[] = [
  {
    id: "ORD001",
    orderDate: new Date("2025-10-20"),
    items: [
      {
        id: "1",
        productName: "Organic Finger Millet",
        quantity: 5,
        unit: "kg",
        price: 450,
        seller: "Green Valley Farms",
      },
    ],
    totalAmount: 2250,
    status: "delivered",
    deliveryDate: new Date("2025-10-23"),
    trackingId: "TRACK001",
    farmOrigin: "Karnataka",
  },
  {
    id: "ORD002",
    orderDate: new Date("2025-10-18"),
    items: [
      {
        id: "2",
        productName: "Pearl Millet Flour",
        quantity: 2,
        unit: "kg",
        price: 320,
        seller: "Millet Innovations Co",
      },
      {
        id: "3",
        productName: "Barnyard Millet",
        quantity: 3,
        unit: "kg",
        price: 420,
        seller: "Sustainable Harvest",
      },
    ],
    totalAmount: 1900,
    status: "shipped",
    trackingId: "TRACK002",
    farmOrigin: "Rajasthan, Odisha",
  },
  {
    id: "ORD003",
    orderDate: new Date("2025-10-15"),
    items: [
      {
        id: "4",
        productName: "Millet Breakfast Cereal",
        quantity: 1,
        unit: "box",
        price: 380,
        seller: "Healthy Grains Ltd",
      },
    ],
    totalAmount: 380,
    status: "processing",
    trackingId: "TRACK003",
    farmOrigin: "Tamil Nadu",
  },
]

export const mockFavorites: Favorite[] = [
  {
    id: "fav1",
    productName: "Organic Finger Millet",
    seller: "Green Valley Farms",
    price: 450,
    category: "Grains",
  },
  {
    id: "fav2",
    productName: "Millet Breakfast Cereal",
    seller: "Healthy Grains Ltd",
    price: 380,
    category: "Processed",
  },
]

export const orderStatusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

export const orderStatusSteps: Record<OrderStatus, number> = {
  pending: 1,
  processing: 2,
  shipped: 3,
  delivered: 4,
  cancelled: 0,
}

export interface FarmerProduct {
  id: string
  name: string
  category: string
  quantity: number
  unit: string
  price: number
  description: string
  certifications: string[]
  uploadedAt: Date
  sold: number
}

export interface FarmerStats {
  totalProducts: number
  totalSold: number
  totalEarnings: number
  averageRating: number
  activeListings: number
}

export interface SalesData {
  date: string
  sales: number
  revenue: number
}

export const mockFarmerProducts: FarmerProduct[] = [
  {
    id: "fp1",
    name: "Organic Finger Millet",
    category: "Grains",
    quantity: 500,
    unit: "kg",
    price: 450,
    description: "Premium organic finger millet from sustainable farms",
    certifications: ["Organic", "Fair Trade"],
    uploadedAt: new Date("2025-10-01"),
    sold: 120,
  },
  {
    id: "fp2",
    name: "Barnyard Millet",
    category: "Grains",
    quantity: 300,
    unit: "kg",
    price: 420,
    description: "Premium barnyard millet with excellent nutritional value",
    certifications: ["Organic"],
    uploadedAt: new Date("2025-09-15"),
    sold: 85,
  },
  {
    id: "fp3",
    name: "Little Millet",
    category: "Grains",
    quantity: 200,
    unit: "kg",
    price: 390,
    description: "Small millet variety rich in minerals and fiber",
    certifications: ["Organic"],
    uploadedAt: new Date("2025-09-01"),
    sold: 45,
  },
]

export const mockSalesData: SalesData[] = [
  { date: "Oct 1", sales: 12, revenue: 5400 },
  { date: "Oct 5", sales: 8, revenue: 3600 },
  { date: "Oct 10", sales: 15, revenue: 6750 },
  { date: "Oct 15", sales: 10, revenue: 4500 },
  { date: "Oct 20", sales: 18, revenue: 8100 },
  { date: "Oct 25", sales: 14, revenue: 6300 },
]

export const mockFarmerStats: FarmerStats = {
  totalProducts: 3,
  totalSold: 250,
  totalEarnings: 112500,
  averageRating: 4.8,
  activeListings: 3,
}

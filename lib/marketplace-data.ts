export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  seller: {
    id: string
    name: string
    type: "farmer" | "fpo" | "startup"
    rating: number
  }
  image: string
  quantity: number
  unit: string
  origin: string
  certifications: string[]
}

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Organic Finger Millet",
    description: "Premium organic finger millet from sustainable farms",
    price: 450,
    category: "Grains",
    seller: {
      id: "s1",
      name: "Green Valley Farms",
      type: "farmer",
      rating: 4.8,
    },
    image: "/finger-millet-grains.jpg",
    quantity: 100,
    unit: "kg",
    origin: "Karnataka",
    certifications: ["Organic", "Fair Trade"],
  },
  {
    id: "2",
    name: "Pearl Millet Flour",
    description: "Fine millet flour perfect for traditional recipes",
    price: 320,
    category: "Flour",
    seller: {
      id: "s2",
      name: "Millet Innovations Co",
      type: "startup",
      rating: 4.6,
    },
    image: "/millet-flour.jpg",
    quantity: 50,
    unit: "kg",
    origin: "Rajasthan",
    certifications: ["Organic"],
  },
  {
    id: "3",
    name: "Foxtail Millet Seeds",
    description: "High-quality foxtail millet seeds for planting",
    price: 280,
    category: "Seeds",
    seller: {
      id: "s3",
      name: "Farmer Producer Organization",
      type: "fpo",
      rating: 4.7,
    },
    image: "/foxtail-millet-seeds.jpg",
    quantity: 200,
    unit: "kg",
    origin: "Maharashtra",
    certifications: ["Certified Seeds"],
  },
  {
    id: "4",
    name: "Millet Breakfast Cereal",
    description: "Nutritious breakfast cereal made from mixed millets",
    price: 380,
    category: "Processed",
    seller: {
      id: "s4",
      name: "Healthy Grains Ltd",
      type: "startup",
      rating: 4.9,
    },
    image: "/millet-cereal-breakfast.jpg",
    quantity: 75,
    unit: "kg",
    origin: "Tamil Nadu",
    certifications: ["Organic", "Gluten-Free"],
  },
  {
    id: "5",
    name: "Barnyard Millet",
    description: "Premium barnyard millet with excellent nutritional value",
    price: 420,
    category: "Grains",
    seller: {
      id: "s5",
      name: "Sustainable Harvest",
      type: "farmer",
      rating: 4.5,
    },
    image: "/barnyard-millet.jpg",
    quantity: 120,
    unit: "kg",
    origin: "Odisha",
    certifications: ["Organic"],
  },
  {
    id: "6",
    name: "Millet Snack Bars",
    description: "Delicious and healthy millet-based snack bars",
    price: 250,
    category: "Processed",
    seller: {
      id: "s6",
      name: "Nutri Foods",
      type: "startup",
      rating: 4.7,
    },
    image: "/millet-snack-bars.jpg",
    quantity: 60,
    unit: "box",
    origin: "Gujarat",
    certifications: ["Vegan", "Gluten-Free"],
  },
  {
    id: "7",
    name: "Little Millet",
    description: "Small millet variety rich in minerals and fiber",
    price: 390,
    category: "Grains",
    seller: {
      id: "s7",
      name: "Rural Connect FPO",
      type: "fpo",
      rating: 4.6,
    },
    image: "/little-millet.jpg",
    quantity: 150,
    unit: "kg",
    origin: "Andhra Pradesh",
    certifications: ["Organic"],
  },
  {
    id: "8",
    name: "Millet Pasta",
    description: "Gluten-free pasta made from millet flour",
    price: 340,
    category: "Processed",
    seller: {
      id: "s8",
      name: "Wellness Foods",
      type: "startup",
      rating: 4.8,
    },
    image: "/millet-pasta.jpg",
    quantity: 40,
    unit: "kg",
    origin: "Punjab",
    certifications: ["Gluten-Free", "Vegan"],
  },
]

export const categories = ["All", "Grains", "Flour", "Seeds", "Processed"]
export const sellerTypes = ["All", "Farmer", "FPO", "Startup"]
export const priceRanges = [
  { label: "All Prices", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Under 300", min: 0, max: 300 },
  { label: "300 - 400", min: 300, max: 400 },
  { label: "Above 400", min: 400, max: Number.POSITIVE_INFINITY },
]

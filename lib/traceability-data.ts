export interface TraceabilityStep {
  id: string
  stage: string
  title: string
  description: string
  date: Date
  location: string
  details: string[]
  icon: string
}

export interface FarmInfo {
  name: string
  farmer: string
  location: string
  area: number
  soilType: string
  waterSource: string
  certifications: string[]
  practices: string[]
}

export interface ProductTraceability {
  productId: string
  productName: string
  batchNumber: string
  quantity: number
  unit: string
  farm: FarmInfo
  steps: TraceabilityStep[]
  certifications: string[]
  qualityChecks: QualityCheck[]
}

export interface QualityCheck {
  date: Date
  type: string
  result: string
  inspector: string
}

export const mockTraceabilityData: ProductTraceability = {
  productId: "1",
  productName: "Organic Finger Millet",
  batchNumber: "BATCH-2025-001",
  quantity: 100,
  unit: "kg",
  farm: {
    name: "Green Valley Farms",
    farmer: "Rajesh Kumar",
    location: "Hassan District, Karnataka",
    area: 25,
    soilType: "Black Soil",
    waterSource: "Rainwater Harvesting",
    certifications: ["Organic", "Fair Trade", "Rainforest Alliance"],
    practices: ["Crop Rotation", "Natural Composting", "Integrated Pest Management"],
  },
  steps: [
    {
      id: "1",
      stage: "Farming",
      title: "Planting & Cultivation",
      description: "Seeds planted and crops cultivated using organic methods",
      date: new Date("2025-06-15"),
      location: "Hassan District, Karnataka",
      details: [
        "Organic seeds sourced from certified suppliers",
        "Natural fertilizers applied",
        "Drip irrigation system used",
        "No pesticides used",
      ],
      icon: "🌱",
    },
    {
      id: "2",
      stage: "Farming",
      title: "Harvesting",
      description: "Crops harvested at optimal maturity",
      date: new Date("2025-09-20"),
      location: "Hassan District, Karnataka",
      details: [
        "Manual harvesting to ensure quality",
        "Harvested at peak ripeness",
        "Immediate drying process started",
        "No chemical treatment applied",
      ],
      icon: "🌾",
    },
    {
      id: "3",
      stage: "Processing",
      title: "Cleaning & Sorting",
      description: "Grains cleaned and sorted by quality",
      date: new Date("2025-09-25"),
      location: "Processing Center, Hassan",
      details: [
        "Mechanical cleaning without chemicals",
        "Sorted by size and quality",
        "Damaged grains removed",
        "Moisture content checked",
      ],
      icon: "🔍",
    },
    {
      id: "4",
      stage: "Processing",
      title: "Packaging",
      description: "Grains packaged in eco-friendly materials",
      date: new Date("2025-09-28"),
      location: "Processing Center, Hassan",
      details: [
        "Packed in biodegradable bags",
        "Vacuum sealed for freshness",
        "Batch number labeled",
        "Quality seal applied",
      ],
      icon: "📦",
    },
    {
      id: "5",
      stage: "Logistics",
      title: "Warehouse Storage",
      description: "Stored in climate-controlled facility",
      date: new Date("2025-09-29"),
      location: "Central Warehouse, Bangalore",
      details: ["Temperature: 15-20°C", "Humidity: 60-70%", "Regular quality checks", "Pest-free environment"],
      icon: "🏭",
    },
    {
      id: "6",
      stage: "Logistics",
      title: "Shipping",
      description: "Product shipped to consumer",
      date: new Date("2025-10-20"),
      location: "In Transit",
      details: [
        "Shipped via refrigerated transport",
        "Tracking ID: TRACK001",
        "Estimated delivery: 2-3 days",
        "Insured shipment",
      ],
      icon: "🚚",
    },
    {
      id: "7",
      stage: "Delivery",
      title: "Delivered to Consumer",
      description: "Product received by consumer",
      date: new Date("2025-10-23"),
      location: "Consumer Address",
      details: ["Delivered in perfect condition", "Packaging intact", "Quality verified", "Ready to consume"],
      icon: "✓",
    },
  ],
  certifications: ["Organic", "Fair Trade", "Rainforest Alliance", "Non-GMO"],
  qualityChecks: [
    {
      date: new Date("2025-09-25"),
      type: "Moisture Content",
      result: "12.5% - PASS",
      inspector: "Quality Lab, Hassan",
    },
    {
      date: new Date("2025-09-26"),
      type: "Pesticide Residue",
      result: "Not Detected - PASS",
      inspector: "Certified Lab",
    },
    {
      date: new Date("2025-09-27"),
      type: "Microbial Count",
      result: "Within Limits - PASS",
      inspector: "Food Safety Lab",
    },
    {
      date: new Date("2025-09-28"),
      type: "Heavy Metals",
      result: "Not Detected - PASS",
      inspector: "Certified Lab",
    },
  ],
}

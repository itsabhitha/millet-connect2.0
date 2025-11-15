export interface Scheme {
  id: string
  name: string
  description: string
  ministry: string
  state: string
  category: string
  benefits: string[]
  eligibility: string[]
  subsidy: string
  applicationProcess: string[]
  deadline: string
  website: string
  contactEmail: string
}

export const mockSchemes: Scheme[] = [
  {
    id: "scheme1",
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    description: "Direct income support scheme for farmers providing financial assistance",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    state: "All India",
    category: "Income Support",
    benefits: [
      "₹6,000 per year in three installments",
      "Direct transfer to bank account",
      "No collateral required",
      "Applicable to all landholding farmers",
    ],
    eligibility: [
      "Indian citizen",
      "Farmer with cultivable land",
      "Age 18 years or above",
      "Not a beneficiary of any other government scheme",
    ],
    subsidy: "₹6,000 per year",
    applicationProcess: [
      "Visit PM-KISAN portal (pmkisan.gov.in)",
      "Register with Aadhaar and bank details",
      "Submit land records",
      "Verification by local authorities",
      "Approval and fund transfer",
    ],
    deadline: "Ongoing",
    website: "https://pmkisan.gov.in",
    contactEmail: "support@pmkisan.gov.in",
  },
  {
    id: "scheme2",
    name: "Soil Health Card Scheme",
    description: "Provides soil testing and recommendations for improved crop productivity",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    state: "All India",
    category: "Soil Management",
    benefits: [
      "Free soil testing",
      "Personalized nutrient recommendations",
      "Improved crop yield",
      "Reduced fertilizer costs",
      "Environmental protection",
    ],
    eligibility: ["All farmers", "Landholding farmers", "Tenant farmers", "Sharecroppers"],
    subsidy: "100% free soil testing",
    applicationProcess: [
      "Contact local agricultural office",
      "Provide land details",
      "Soil sample collection",
      "Laboratory testing",
      "Receive soil health card with recommendations",
    ],
    deadline: "Ongoing",
    website: "https://soilhealth.dac.gov.in",
    contactEmail: "support@soilhealth.gov.in",
  },
  {
    id: "scheme3",
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    description: "Crop insurance scheme providing protection against crop failure",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    state: "All India",
    category: "Insurance",
    benefits: [
      "Comprehensive crop insurance coverage",
      "Protection against natural calamities",
      "Subsidized premiums",
      "Quick claim settlement",
      "Coverage for yield loss",
    ],
    eligibility: [
      "All farmers (landholding and tenant)",
      "Farmers with cultivable land",
      "Growing notified crops",
      "No age restriction",
    ],
    subsidy: "50-75% premium subsidy",
    applicationProcess: [
      "Contact nearest bank or insurance agent",
      "Fill application form",
      "Provide land records and crop details",
      "Pay premium (farmer's share)",
      "Policy issuance",
    ],
    deadline: "Before sowing season",
    website: "https://pmfby.gov.in",
    contactEmail: "support@pmfby.gov.in",
  },
  {
    id: "scheme4",
    name: "Paramparagat Krishi Vikas Yojana (PKVY)",
    description: "Organic farming promotion scheme with financial assistance",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    state: "All India",
    category: "Organic Farming",
    benefits: [
      "₹50,000 per hectare over 3 years",
      "Organic certification support",
      "Training and capacity building",
      "Market linkage assistance",
      "Premium prices for organic products",
    ],
    eligibility: [
      "Farmers willing to adopt organic farming",
      "Minimum 0.5 hectare land",
      "Commitment for 3 years",
      "No chemical fertilizer use",
    ],
    subsidy: "₹50,000 per hectare (3 years)",
    applicationProcess: [
      "Apply through agricultural department",
      "Submit land records",
      "Attend organic farming training",
      "Form farmer group (minimum 10 farmers)",
      "Receive financial assistance in installments",
    ],
    deadline: "Ongoing",
    website: "https://pkvy.gov.in",
    contactEmail: "support@pkvy.gov.in",
  },
  {
    id: "scheme5",
    name: "Rashtriya Krishi Vikas Yojana (RKVY)",
    description: "State-specific agricultural development scheme with flexible funding",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    state: "State-specific",
    category: "Agricultural Development",
    benefits: [
      "Flexible funding for agricultural projects",
      "Infrastructure development support",
      "Technology adoption assistance",
      "Value chain development",
      "Market linkage support",
    ],
    eligibility: [
      "Farmers and farmer groups",
      "Agricultural entrepreneurs",
      "State governments",
      "NGOs working in agriculture",
    ],
    subsidy: "Up to 100% project cost",
    applicationProcess: [
      "Contact state agricultural department",
      "Prepare project proposal",
      "Submit to state nodal agency",
      "Project evaluation and approval",
      "Fund disbursement",
    ],
    deadline: "Varies by state",
    website: "https://rkvy.nic.in",
    contactEmail: "support@rkvy.gov.in",
  },
  {
    id: "scheme6",
    name: "Kisan Credit Card (KCC) Scheme",
    description: "Credit facility for farmers to meet agricultural and allied activities",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    state: "All India",
    category: "Credit Facility",
    benefits: [
      "Easy credit access",
      "Flexible repayment terms",
      "Subsidized interest rates",
      "No collateral for small loans",
      "Coverage for crop and allied activities",
    ],
    eligibility: ["Individual farmers", "Tenant farmers", "Sharecroppers", "Farmer groups", "Age 18-75 years"],
    subsidy: "Interest subvention up to 4%",
    applicationProcess: [
      "Visit nearest bank",
      "Fill KCC application form",
      "Provide land records and ID proof",
      "Bank verification",
      "Card issuance",
    ],
    deadline: "Ongoing",
    website: "https://kcc.gov.in",
    contactEmail: "support@kcc.gov.in",
  },
]

export const categories = [
  "All",
  "Income Support",
  "Soil Management",
  "Insurance",
  "Organic Farming",
  "Agricultural Development",
  "Credit Facility",
]

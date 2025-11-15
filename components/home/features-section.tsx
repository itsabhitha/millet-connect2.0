import { Card } from "@/components/ui/card"
import Image from "next/image"

const features = [
  {
    title: "Direct Connection",
    description: "Connect directly with farmers and producers, eliminating middlemen",
    image: "/farmer-handshake-direct-connection.jpg",
  },
  {
    title: "Full Traceability",
    description: "Track your millet from farm to table with complete transparency",
    image: "/supply-chain-tracking-transparency.jpg",
  },
  {
    title: "Fair Pricing",
    description: "Farmers get fair prices, consumers get quality products",
    image: "/fair-trade-pricing-scales.jpg",
  },
  {
    title: "Community Support",
    description: "Join a community of health-conscious consumers and sustainable farmers",
    image: "/community-farmers-gathering.jpg",
  },
  {
    title: "Government Schemes",
    description: "Access information about agricultural schemes and subsidies",
    image: "/government-agricultural-support.jpg",
  },
  {
    title: "Recipes & Tips",
    description: "Learn how to prepare and cook millet with community recipes",
    image: "/millet-cooking-recipes-kitchen.jpg",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-16 px-8 lg:px-16 bg-background">
      <div className="w-full">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose MilletConnect?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden bg-muted">
                <Image
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

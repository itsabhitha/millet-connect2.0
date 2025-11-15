import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

const userTypes = [
  {
    role: "farmer",
    title: "For Farmers",
    description: "Grow and sell your millet directly to consumers and businesses",
    benefits: ["Upload your products", "Track sales", "Get fair prices", "Build your brand"],
    cta: "Start Selling",
    image: "/farmer-in-millet-field-harvesting.jpg",
  },
  {
    role: "consumer",
    title: "For Consumers",
    description: "Buy fresh, traceable millet products directly from farmers",
    benefits: ["Browse products", "Track origin", "Support farmers", "Healthy choices"],
    cta: "Shop Now",
    image: "/fresh-millet-products-healthy-food.jpg",
  },
  {
    role: "fpo",
    title: "For FPOs",
    description: "Aggregate and sell millet from multiple farmers at scale",
    benefits: ["Manage farmers", "Bulk sales", "Market access", "Quality control"],
    cta: "Join as FPO",
    image: "/farmers-cooperative-group-meeting.jpg",
  },
  {
    role: "startup",
    title: "For Startups",
    description: "Process and innovate with millet products",
    benefits: ["Source materials", "Market access", "Consumer insights", "Growth support"],
    cta: "Partner With Us",
    image: "/food-processing-startup-innovation.jpg",
  },
]

export function UserTypesSection() {
  return (
    <section className="py-16 px-4 bg-secondary/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">For Everyone in the Millet Ecosystem</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userTypes.map((type) => (
            <Card key={type.role} className="overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src={type.image || "/placeholder.svg"}
                  alt={type.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-2 text-primary">{type.title}</h3>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <ul className="space-y-2 mb-8 flex-grow">
                  {type.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-primary font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup">
                  <Button className="w-full">{type.cta}</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

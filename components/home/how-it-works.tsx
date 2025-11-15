import { Card } from "@/components/ui/card"

const steps = [
  {
    number: "1",
    title: "Sign Up",
    description: "Create your account and choose your role in the millet ecosystem",
  },
  {
    number: "2",
    title: "Connect",
    description: "Browse products or list your offerings on the marketplace",
  },
  {
    number: "3",
    title: "Trade",
    description: "Buy or sell millet products with complete transparency",
  },
  {
    number: "4",
    title: "Track",
    description: "Follow your products from farm to table with full traceability",
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-6 text-center h-full">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </Card>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border transform -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

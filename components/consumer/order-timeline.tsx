import type { OrderStatus } from "@/lib/consumer-data"
import { orderStatusSteps } from "@/lib/consumer-data"

interface OrderTimelineProps {
  status: OrderStatus
}

const steps = [
  { label: "Order Placed", icon: "📦" },
  { label: "Processing", icon: "⚙️" },
  { label: "Shipped", icon: "🚚" },
  { label: "Delivered", icon: "✓" },
]

export function OrderTimeline({ status }: OrderTimelineProps) {
  const currentStep = orderStatusSteps[status]

  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-2 ${
              index < currentStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            {step.icon}
          </div>
          <p className="text-xs text-center text-muted-foreground">{step.label}</p>
          {index < steps.length - 1 && (
            <div
              className={`h-1 w-full mt-2 ${index < currentStep - 1 ? "bg-primary" : "bg-muted"}`}
              style={{ marginTop: "-24px", marginBottom: "24px" }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

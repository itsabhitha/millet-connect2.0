import { Card } from "@/components/ui/card"
import type { TraceabilityStep } from "@/lib/traceability-data"

interface JourneyTimelineProps {
  steps: TraceabilityStep[]
}

export function JourneyTimeline({ steps }: JourneyTimelineProps) {
  const stages = ["Farming", "Processing", "Logistics", "Delivery"]

  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold mb-8">Farm to Consumer Journey</h3>

      <div className="space-y-8">
        {steps.map((step, index) => (
          <div key={step.id} className="relative">
            {/* Timeline connector */}
            {index < steps.length - 1 && <div className="absolute left-6 top-16 w-1 h-12 bg-border" />}

            <div className="flex gap-6">
              {/* Timeline dot */}
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold flex-shrink-0">
                  {step.icon}
                </div>
              </div>

              {/* Content */}
              <div className="flex-grow pb-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase">{step.stage}</p>
                    <h4 className="text-lg font-bold">{step.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.date.toLocaleDateString()}</p>
                </div>

                <p className="text-muted-foreground mb-3">{step.description}</p>
                <p className="text-sm text-muted-foreground mb-3">📍 {step.location}</p>

                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm font-semibold mb-2">Details:</p>
                  <ul className="space-y-1 text-sm">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

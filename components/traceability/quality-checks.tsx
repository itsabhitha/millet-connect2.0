import { Card } from "@/components/ui/card"
import type { QualityCheck } from "@/lib/traceability-data"

interface QualityChecksProps {
  checks: QualityCheck[]
}

export function QualityChecks({ checks }: QualityChecksProps) {
  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold mb-6">Quality Assurance</h3>

      <div className="space-y-4">
        {checks.map((check, index) => (
          <div key={index} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="font-semibold">{check.type}</p>
                <p className="text-sm text-muted-foreground">{check.date.toLocaleDateString()}</p>
              </div>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {check.result}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Inspector: {check.inspector}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-primary/10 rounded-lg">
        <p className="text-sm">
          <span className="font-semibold text-primary">All quality checks passed.</span> This product meets all food
          safety and organic standards.
        </p>
      </div>
    </Card>
  )
}

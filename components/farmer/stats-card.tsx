import { Card } from "@/components/ui/card"

interface StatsCardProps {
  label: string
  value: string | number
  icon: string
  trend?: string
}

export function StatsCard({ label, value, icon, trend }: StatsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-3xl font-bold">{value}</p>
          {trend && <p className="text-xs text-primary mt-2">{trend}</p>}
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </Card>
  )
}

import { Card } from "@/components/ui/card"
import type { FarmInfo } from "@/lib/traceability-data"

interface FarmInfoCardProps {
  farm: FarmInfo
}

export function FarmInfoCard({ farm }: FarmInfoCardProps) {
  return (
    <Card className="p-6">
      <h3 className="text-2xl font-bold mb-4">{farm.name}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold mb-3">Farm Details</h4>
          <div className="space-y-2 text-sm">
            <div>
              <p className="text-muted-foreground">Farmer</p>
              <p className="font-medium">{farm.farmer}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Location</p>
              <p className="font-medium">{farm.location}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Farm Area</p>
              <p className="font-medium">{farm.area} hectares</p>
            </div>
            <div>
              <p className="text-muted-foreground">Soil Type</p>
              <p className="font-medium">{farm.soilType}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Water Source</p>
              <p className="font-medium">{farm.waterSource}</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Certifications</h4>
          <div className="flex flex-wrap gap-2 mb-6">
            {farm.certifications.map((cert) => (
              <span key={cert} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {cert}
              </span>
            ))}
          </div>

          <h4 className="font-semibold mb-3">Farming Practices</h4>
          <ul className="space-y-1 text-sm">
            {farm.practices.map((practice) => (
              <li key={practice} className="flex items-center gap-2">
                <span className="text-primary">✓</span>
                <span>{practice}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  )
}

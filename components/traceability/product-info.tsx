import { Card } from "@/components/ui/card"

interface ProductInfoProps {
  productName: string
  batchNumber: string
  quantity: number
  unit: string
  certifications: string[]
}

export function ProductInfo({ productName, batchNumber, quantity, unit, certifications }: ProductInfoProps) {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
      <h2 className="text-3xl font-bold mb-4">{productName}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Batch Number</p>
          <p className="text-lg font-semibold font-mono">{batchNumber}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-1">Quantity</p>
          <p className="text-lg font-semibold">
            {quantity} {unit}
          </p>
        </div>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-3">Certifications</p>
        <div className="flex flex-wrap gap-2">
          {certifications.map((cert) => (
            <span key={cert} className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
              {cert}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}

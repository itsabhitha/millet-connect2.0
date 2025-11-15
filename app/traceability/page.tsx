"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/home/footer"
import { ProductInfo } from "@/components/traceability/product-info"
import { FarmInfoCard } from "@/components/traceability/farm-info-card"
import { JourneyTimeline } from "@/components/traceability/journey-timeline"
import { QualityChecks } from "@/components/traceability/quality-checks"
import { mockTraceabilityData } from "@/lib/traceability-data"

function TraceabilityContent() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  const data = mockTraceabilityData

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Product Traceability</h1>
            <p className="text-muted-foreground">Track your product's complete journey from farm to your table</p>
            {orderId && <p className="text-sm text-muted-foreground mt-2">Order ID: {orderId}</p>}
          </div>

          {/* Product Info */}
          <div className="mb-8">
            <ProductInfo
              productName={data.productName}
              batchNumber={data.batchNumber}
              quantity={data.quantity}
              unit={data.unit}
              certifications={data.certifications}
            />
          </div>

          {/* Farm Info */}
          <div className="mb-8">
            <FarmInfoCard farm={data.farm} />
          </div>

          {/* Journey Timeline */}
          <div className="mb-8">
            <JourneyTimeline steps={data.steps} />
          </div>

          {/* Quality Checks */}
          <div className="mb-8">
            <QualityChecks checks={data.qualityChecks} />
          </div>

          {/* Additional Info */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h3 className="text-lg font-bold mb-4">Why Traceability Matters</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>
                  <strong>Food Safety:</strong> Know exactly where your food comes from and how it was handled
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>
                  <strong>Support Farmers:</strong> Direct connection ensures fair compensation for farmers
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>
                  <strong>Quality Assurance:</strong> Multiple quality checks ensure product meets highest standards
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>
                  <strong>Environmental Impact:</strong> Transparent supply chain promotes sustainable practices
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default function TraceabilityPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TraceabilityContent />
    </Suspense>
  )
}

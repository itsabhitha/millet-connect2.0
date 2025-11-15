"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Scheme } from "@/lib/schemes-data"

interface SchemeDetailsModalProps {
  scheme: Scheme | null
  onClose: () => void
}

export function SchemeDetailsModal({ scheme, onClose }: SchemeDetailsModalProps) {
  if (!scheme) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
                {scheme.category}
              </span>
              <h2 className="text-2xl font-bold">{scheme.name}</h2>
            </div>
            <button onClick={onClose} className="text-2xl text-muted-foreground hover:text-foreground">
              ✕
            </button>
          </div>

          <p className="text-muted-foreground mb-6">{scheme.description}</p>

          <div className="space-y-6">
            {/* Key Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Subsidy Amount</p>
                <p className="font-bold text-lg text-primary">{scheme.subsidy}</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Application Deadline</p>
                <p className="font-bold">{scheme.deadline}</p>
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h3 className="font-bold text-lg mb-3">Key Benefits</h3>
              <ul className="space-y-2">
                {scheme.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-0.5">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Eligibility */}
            <div>
              <h3 className="font-bold text-lg mb-3">Eligibility Criteria</h3>
              <ul className="space-y-2">
                {scheme.eligibility.map((criterion, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-primary font-bold mt-0.5">•</span>
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Process */}
            <div>
              <h3 className="font-bold text-lg mb-3">Application Process</h3>
              <ol className="space-y-2">
                {scheme.applicationProcess.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Contact Info */}
            <div className="bg-secondary/20 p-4 rounded-lg">
              <h3 className="font-bold mb-2">Contact Information</h3>
              <p className="text-sm mb-1">
                <span className="font-semibold">Email:</span> {scheme.contactEmail}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Website:</span>{" "}
                <a
                  href={scheme.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {scheme.website}
                </a>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button className="flex-1" onClick={() => window.open(scheme.website, "_blank")}>
                Apply Now
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

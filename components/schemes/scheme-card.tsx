"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Scheme } from "@/lib/schemes-data"

interface SchemeCardProps {
  scheme: Scheme
  onLearnMore: (scheme: Scheme) => void
}

export function SchemeCard({ scheme, onLearnMore }: SchemeCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="mb-4">
        <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
          {scheme.category}
        </span>
        <h3 className="text-lg font-bold mb-2 line-clamp-2">{scheme.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{scheme.description}</p>
      </div>

      <div className="space-y-2 mb-4 flex-grow">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold text-primary">Subsidy:</span>
          <span>{scheme.subsidy}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">Ministry:</span>
          <span className="text-muted-foreground">{scheme.ministry}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">Deadline:</span>
          <span className="text-muted-foreground">{scheme.deadline}</span>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="mb-3">
          <p className="text-xs font-semibold text-muted-foreground mb-2">Key Benefits:</p>
          <ul className="text-xs space-y-1">
            {scheme.benefits.slice(0, 2).map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        <Button onClick={() => onLearnMore(scheme)} className="w-full">
          Learn More
        </Button>
      </div>
    </Card>
  )
}

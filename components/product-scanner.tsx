"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, QrCode, AlertCircle, CheckCircle } from "lucide-react"

interface ScanResult {
  productId: string
  productName: string
  farmName: string
  certifications: string[]
  harvestDate: string
  verified: boolean
}

export function ProductScanner() {
  const [isOpen, setIsOpen] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [productId, setProductId] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleScan = async () => {
    if (!productId.trim()) {
      setError("Please enter a product ID")
      return
    }

    setIsLoading(true)
    setError("")

    // Simulate API call to verify product
    setTimeout(() => {
      // Mock verification data
      const mockProducts: Record<string, ScanResult> = {
        "MILLET-001": {
          productId: "MILLET-001",
          productName: "Organic Finger Millet",
          farmName: "Green Valley Farms",
          certifications: ["Organic", "Fair Trade", "Non-GMO"],
          harvestDate: "2024-09-15",
          verified: true,
        },
        "MILLET-002": {
          productId: "MILLET-002",
          productName: "Foxtail Millet Seeds",
          farmName: "Sustainable Harvest Co.",
          certifications: ["Organic", "Pesticide-Free"],
          harvestDate: "2024-08-20",
          verified: true,
        },
      }

      const result = mockProducts[productId.toUpperCase()]
      if (result) {
        setScanResult(result)
      } else {
        setError("Product not found. Please check the ID and try again.")
      }
      setIsLoading(false)
    }, 800)
  }

  return (
    <>
      {/* Floating Scanner Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-4 shadow-lg transition-all hover:shadow-xl hover:scale-110"
        aria-label="Scan product"
      >
        <QrCode className="w-6 h-6" />
      </button>

      {/* Scanner Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl shadow-2xl max-w-md w-full p-8 space-y-6 animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 rounded-lg p-2">
                  <QrCode className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-heading font-bold text-foreground">Verify Product</h2>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false)
                  setScanResult(null)
                  setProductId("")
                  setError("")
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!scanResult ? (
              <>
                {/* Input Section */}
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Enter the product ID or scan the QR code to verify authenticity
                  </p>
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="e.g., MILLET-001"
                      value={productId}
                      onChange={(e) => {
                        setProductId(e.target.value)
                        setError("")
                      }}
                      onKeyPress={(e) => e.key === "Enter" && handleScan()}
                      className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 p-3 rounded-lg">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      {error}
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <Button
                  onClick={handleScan}
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg h-11"
                >
                  {isLoading ? "Verifying..." : "Verify Product"}
                </Button>

                {/* Info */}
                <p className="text-xs text-muted-foreground text-center">Try: MILLET-001 or MILLET-002</p>
              </>
            ) : (
              <>
                {/* Result Section */}
                <div className="space-y-4">
                  {/* Verification Status */}
                  <div className="flex items-center gap-3 bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-green-900 dark:text-green-100">Verified Authentic</p>
                      <p className="text-xs text-green-700 dark:text-green-300">Product authenticity confirmed</p>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="space-y-3 bg-muted/50 p-4 rounded-lg">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Product</p>
                      <p className="text-sm font-medium text-foreground mt-1">{scanResult.productName}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Farm</p>
                      <p className="text-sm font-medium text-foreground mt-1">{scanResult.farmName}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Harvest Date</p>
                      <p className="text-sm font-medium text-foreground mt-1">{scanResult.harvestDate}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                        Certifications
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {scanResult.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <Button
                  onClick={() => {
                    setIsOpen(false)
                    setScanResult(null)
                    setProductId("")
                  }}
                  variant="outline"
                  className="w-full"
                >
                  Close
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

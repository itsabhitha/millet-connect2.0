"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

interface ProductUploadFormProps {
  onSubmit: (data: any) => void
}

export function ProductUploadForm({ onSubmit }: ProductUploadFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "Grains",
    quantity: "",
    unit: "kg",
    price: "",
    description: "",
    certifications: [] as string[],
  })

  const [isOpen, setIsOpen] = useState(false)

  const certificationOptions = ["Organic", "Fair Trade", "Certified Seeds", "Gluten-Free", "Vegan"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      name: "",
      category: "Grains",
      quantity: "",
      unit: "kg",
      price: "",
      description: "",
      certifications: [],
    })
    setIsOpen(false)
  }

  const toggleCertification = (cert: string) => {
    setFormData((prev) => ({
      ...prev,
      certifications: prev.certifications.includes(cert)
        ? prev.certifications.filter((c) => c !== cert)
        : [...prev.certifications, cert],
    }))
  }

  if (!isOpen) {
    return (
      <Button onClick={() => setIsOpen(true)} className="w-full">
        Upload New Product
      </Button>
    )
  }

  return (
    <Card className="p-6 mb-6">
      <h3 className="text-lg font-semibold mb-4">Upload New Product</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Product Name</label>
            <Input
              type="text"
              placeholder="e.g., Organic Finger Millet"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            >
              <option>Grains</option>
              <option>Flour</option>
              <option>Seeds</option>
              <option>Processed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <Input
              type="number"
              placeholder="100"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Unit</label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            >
              <option>kg</option>
              <option>box</option>
              <option>bag</option>
              <option>ton</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Price per Unit (₹)</label>
            <Input
              type="number"
              placeholder="450"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            placeholder="Describe your product..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background"
            rows={3}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-3">Certifications</label>
          <div className="flex flex-wrap gap-2">
            {certificationOptions.map((cert) => (
              <button
                key={cert}
                type="button"
                onClick={() => toggleCertification(cert)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  formData.certifications.includes(cert)
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {cert}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button type="submit">Upload Product</Button>
          <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="bg-transparent">
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}

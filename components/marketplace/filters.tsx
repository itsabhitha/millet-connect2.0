"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { categories, sellerTypes, priceRanges } from "@/lib/marketplace-data"

interface FiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedSellerType: string
  onSellerTypeChange: (type: string) => void
  selectedPriceRange: number
  onPriceRangeChange: (index: number) => void
}

export function Filters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedSellerType,
  onSellerTypeChange,
  selectedPriceRange,
  onPriceRangeChange,
}: FiltersProps) {
  return (
    <Card className="p-6 h-fit sticky top-24">
      <h2 className="font-bold text-lg mb-4">Filters</h2>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium mb-2">Search Products</label>
          <Input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-3">Category</label>
          <div className="space-y-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  selectedCategory === cat ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Seller Type */}
        <div>
          <label className="block text-sm font-medium mb-3">Seller Type</label>
          <div className="space-y-2">
            {sellerTypes.map((type) => (
              <button
                key={type}
                onClick={() => onSellerTypeChange(type)}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  selectedSellerType === type ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium mb-3">Price Range</label>
          <div className="space-y-2">
            {priceRanges.map((range, index) => (
              <button
                key={range.label}
                onClick={() => onPriceRangeChange(index)}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  selectedPriceRange === index ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <Button
          variant="outline"
          className="w-full bg-transparent"
          onClick={() => {
            onSearchChange("")
            onCategoryChange("All")
            onSellerTypeChange("All")
            onPriceRangeChange(0)
          }}
        >
          Reset Filters
        </Button>
      </div>
    </Card>
  )
}

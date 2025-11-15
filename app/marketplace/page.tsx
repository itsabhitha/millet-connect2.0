"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/home/footer"
import { Filters } from "@/components/marketplace/filters"
import { ProductCard } from "@/components/marketplace/product-card"
import { mockProducts, priceRanges } from "@/lib/marketplace-data"
import Image from "next/image"

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedSellerType, setSelectedSellerType] = useState("All")
  const [selectedPriceRange, setSelectedPriceRange] = useState(0)

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory

      const matchesSellerType =
        selectedSellerType === "All" || product.seller.type.toLowerCase() === selectedSellerType.toLowerCase()

      const priceRange = priceRanges[selectedPriceRange]
      const matchesPrice = product.price >= priceRange.min && product.price <= priceRange.max

      return matchesSearch && matchesCategory && matchesSellerType && matchesPrice
    })
  }, [searchQuery, selectedCategory, selectedSellerType, selectedPriceRange])

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="relative h-64 overflow-hidden mb-8">
          <Image src="/millet-marketplace-products-display.jpg" alt="Marketplace" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30" />
          <div className="absolute inset-0 flex flex-col justify-center items-start px-8 lg:px-16">
            <div className="w-full">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Millet Marketplace</h1>
              <p className="text-lg text-gray-100">
                Browse and buy fresh millet products directly from farmers and producers
              </p>
            </div>
          </div>
        </div>

        <div className="w-full px-8 lg:px-16 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <Filters
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedSellerType={selectedSellerType}
                onSellerTypeChange={setSelectedSellerType}
                selectedPriceRange={selectedPriceRange}
                onPriceRangeChange={setSelectedPriceRange}
              />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
                </p>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No products found matching your filters</p>
                  <button
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory("All")
                      setSelectedSellerType("All")
                      setSelectedPriceRange(0)
                    }}
                    className="text-primary hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

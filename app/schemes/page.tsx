"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/home/footer"
import { SchemeCard } from "@/components/schemes/scheme-card"
import { SchemeDetailsModal } from "@/components/schemes/scheme-details-modal"
import { mockSchemes, categories } from "@/lib/schemes-data"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import type { Scheme } from "@/lib/schemes-data"

export default function SchemesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null)

  const filteredSchemes = useMemo(() => {
    return mockSchemes.filter((scheme) => {
      const matchesSearch =
        scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.benefits.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory = selectedCategory === "All" || scheme.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Government Agricultural Schemes</h1>
            <p className="text-muted-foreground">
              Discover subsidies, financial assistance, and support programs for farmers and agricultural entrepreneurs
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-4 bg-primary/5 border-primary/20">
              <p className="text-sm text-muted-foreground mb-1">Total Schemes</p>
              <p className="text-3xl font-bold text-primary">{mockSchemes.length}</p>
            </Card>
            <Card className="p-4 bg-accent/5 border-accent/20">
              <p className="text-sm text-muted-foreground mb-1">Total Subsidy Available</p>
              <p className="text-3xl font-bold text-accent">₹50,000+</p>
            </Card>
            <Card className="p-4 bg-secondary/5 border-secondary/20">
              <p className="text-sm text-muted-foreground mb-1">Coverage</p>
              <p className="text-3xl font-bold">All India</p>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Search Schemes</label>
              <Input
                type="text"
                placeholder="Search by scheme name, benefits, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">Filter by Category</label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Schemes Grid */}
          {filteredSchemes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredSchemes.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} onLearnMore={setSelectedScheme} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No schemes found matching your search</p>
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
                className="text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Info Section */}
          <Card className="p-6 bg-secondary/10">
            <h3 className="text-lg font-bold mb-4">How to Apply for Government Schemes</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mb-2">
                  1
                </div>
                <p className="font-semibold mb-1">Research</p>
                <p className="text-sm text-muted-foreground">Find schemes matching your needs</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mb-2">
                  2
                </div>
                <p className="font-semibold mb-1">Check Eligibility</p>
                <p className="text-sm text-muted-foreground">Verify you meet all criteria</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mb-2">
                  3
                </div>
                <p className="font-semibold mb-1">Prepare Documents</p>
                <p className="text-sm text-muted-foreground">Gather required paperwork</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold mb-2">
                  4
                </div>
                <p className="font-semibold mb-1">Apply Online</p>
                <p className="text-sm text-muted-foreground">Submit through official portal</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />

      {/* Scheme Details Modal */}
      <SchemeDetailsModal scheme={selectedScheme} onClose={() => setSelectedScheme(null)} />
    </>
  )
}

"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/home/footer"
import { StatsCard } from "@/components/farmer/stats-card"
import { ProductUploadForm } from "@/components/farmer/product-upload-form"
import { SalesChart } from "@/components/farmer/sales-chart"
import { InventoryTable } from "@/components/farmer/inventory-table"
import { mockFarmerProducts, mockSalesData, mockFarmerStats } from "@/lib/farmer-data"
import { redirect } from "next/navigation"

export default function FarmerDashboardPage() {
  const { user } = useAuth()
  const [products, setProducts] = useState(mockFarmerProducts)

  if (!user || user.role !== "farmer") {
    redirect("/")
  }

  const handleProductUpload = (formData: any) => {
    const newProduct = {
      id: `fp${products.length + 1}`,
      ...formData,
      quantity: Number.parseInt(formData.quantity),
      price: Number.parseInt(formData.price),
      uploadedAt: new Date(),
      sold: 0,
    }
    setProducts([newProduct, ...products])
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Farmer Dashboard</h1>
            <p className="text-muted-foreground">Manage your products, track sales, and grow your business</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <StatsCard label="Active Listings" value={mockFarmerStats.activeListings} icon="📦" />
            <StatsCard label="Total Sold" value={mockFarmerStats.totalSold} icon="📊" trend="+12% this month" />
            <StatsCard label="Total Earnings" value={`₹${mockFarmerStats.totalEarnings}`} icon="💰" />
            <StatsCard label="Rating" value={mockFarmerStats.averageRating} icon="⭐" />
            <StatsCard label="Total Products" value={mockFarmerStats.totalProducts} icon="🌾" />
          </div>

          {/* Upload Form */}
          <div className="mb-8">
            <ProductUploadForm onSubmit={handleProductUpload} />
          </div>

          {/* Sales Chart */}
          <div className="mb-8">
            <SalesChart data={mockSalesData} />
          </div>

          {/* Inventory Table */}
          <div>
            <InventoryTable products={products} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/header"
import { Footer } from "@/components/home/footer"
import { OrderCard } from "@/components/consumer/order-card"
import { OrderTimeline } from "@/components/consumer/order-timeline"
import { FavoritesSection } from "@/components/consumer/favorites-section"
import { mockOrders, mockFavorites } from "@/lib/consumer-data"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { redirect } from "next/navigation"
import Link from "next/link"

export default function ConsumerDashboardPage() {
  const { user } = useAuth()
  const [selectedOrder, setSelectedOrder] = useState(mockOrders[0])

  if (!user || user.role !== "consumer") {
    redirect("/")
  }

  const totalSpent = mockOrders.reduce((sum, order) => sum + order.totalAmount, 0)
  const deliveredOrders = mockOrders.filter((order) => order.status === "delivered").length

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Consumer Dashboard</h1>
            <p className="text-muted-foreground">Track your orders and discover your favorite products</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-1">Total Orders</p>
              <p className="text-3xl font-bold">{mockOrders.length}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-1">Delivered</p>
              <p className="text-3xl font-bold">{deliveredOrders}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
              <p className="text-3xl font-bold text-primary">₹{totalSpent}</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Orders Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Your Orders</h2>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} onClick={() => setSelectedOrder(order)} className="cursor-pointer">
                      <OrderCard order={order} />
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/marketplace">
                <Button className="w-full">Continue Shopping</Button>
              </Link>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Order Details */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Order Details</h3>
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Order ID</p>
                    <p className="font-semibold">{selectedOrder.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tracking ID</p>
                    <p className="font-semibold">{selectedOrder.trackingId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Farm Origin</p>
                    <p className="font-semibold">{selectedOrder.farmOrigin}</p>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium mb-3">Delivery Status</p>
                  <OrderTimeline status={selectedOrder.status} />
                </div>
              </Card>

              {/* Favorites */}
              <FavoritesSection favorites={mockFavorites} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

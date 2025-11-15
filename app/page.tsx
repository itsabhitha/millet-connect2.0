"use client"

import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/header"
import { AptosHeaderBanner } from "@/components/home/aptos-header-banner"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturesSection } from "@/components/home/features-section"
import { HowItWorks } from "@/components/home/how-it-works"
import { UserTypesSection } from "@/components/home/user-types-section"
import { AptosDemoSection } from "@/components/home/aptos-demo-section"
import { Footer } from "@/components/home/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  const { user, logout } = useAuth()

  if (user) {
    return (
      <>
        <Header />
        <AptosHeaderBanner />
        <main className="min-h-screen bg-background">
          <div className="w-full px-8 lg:px-16 py-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-2">Welcome back, {user.name}!</h2>
                <p className="text-muted-foreground">
                  You're logged in as <span className="font-semibold capitalize">{user.role}</span>
                </p>
              </div>
              <Button onClick={logout} variant="outline">
                Logout
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold mb-2">Marketplace</h3>
                <p className="text-sm text-muted-foreground mb-4">Browse and trade millet products</p>
                <Link href="/marketplace">
                  <Button variant="outline" size="sm">
                    Go to Marketplace
                  </Button>
                </Link>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold mb-2">Traceability</h3>
                <p className="text-sm text-muted-foreground mb-4">Track products from farm to table</p>
                <Link href="/traceability">
                  <Button variant="outline" size="sm">
                    View Traceability
                  </Button>
                </Link>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold mb-2">Community</h3>
                <p className="text-sm text-muted-foreground mb-4">Join discussions and share recipes</p>
                <Link href="/community">
                  <Button variant="outline" size="sm">
                    Join Community
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <AptosHeaderBanner />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <UserTypesSection />
        <AptosDemoSection />
      </main>
      <Footer />
    </>
  )
}

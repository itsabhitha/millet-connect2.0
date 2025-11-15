"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { ProductScanner } from "@/components/product-scanner"

export function HeroSection() {
  return (
    <>
      <ProductScanner />

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 px-6">
        <div className="absolute inset-0 z-0">
          <Image
            src="/millet-field-harvest-farmers-working.jpg"
            alt="Millet field"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
        </div>

        <div className="relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center px-8 lg:px-16">
            {/* Left content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-primary uppercase tracking-widest fade-in">
                  Welcome to MilletConnect
                </p>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-tight slide-up">
                  Farm to Table,
                  <br />
                  <span className="text-primary">Transparently</span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed slide-up">
                Connect directly with farmers and FPOs. Know your food, support sustainable agriculture, and build a
                stronger community.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 slide-up">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-full px-8 h-12 flex items-center justify-center gap-2 transition-all hover:shadow-lg"
                  >
                    Start Selling
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/marketplace" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-foreground/20 text-foreground hover:bg-muted/50 bg-transparent font-medium rounded-full px-8 h-12 transition-all hover:border-foreground/40"
                  >
                    Browse Products
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-2 pt-4 text-sm text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p>All products verified for authenticity</p>
              </div>

              <div className="flex items-center gap-6 pt-8 border-t border-border">
                <div>
                  <p className="text-2xl font-bold text-foreground">10K+</p>
                  <p className="text-sm text-muted-foreground">Active Farmers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">50K+</p>
                  <p className="text-sm text-muted-foreground">Happy Consumers</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">100%</p>
                  <p className="text-sm text-muted-foreground">Transparent</p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block h-full min-h-96">
              <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/farmer-handshake-direct-connection.jpg"
                  alt="Direct farmer connection"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6 max-w-xs border border-border">
                <p className="text-sm font-medium text-muted-foreground mb-2">Average Farmer Income</p>
                <p className="text-3xl font-bold text-foreground">↑ 45%</p>
                <p className="text-xs text-muted-foreground mt-2">Increase in first year</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

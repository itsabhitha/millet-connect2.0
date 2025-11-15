import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/marketplace-data"
import Image from "next/image"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      <div className="relative h-48 bg-muted overflow-hidden group">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-medium">
              {product.category}
            </span>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">{product.origin}</span>
          </div>
          <div className="flex gap-1 flex-wrap">
            {product.certifications.map((cert) => (
              <span key={cert} className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full">
                {cert}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-3 mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground font-medium">{product.seller.name}</span>
            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">
              ★ {product.seller.rating}
            </span>
          </div>
          <p className="text-xs text-muted-foreground capitalize">{product.seller.type}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div>
            <p className="text-2xl font-bold text-primary">₹{product.price}</p>
            <p className="text-xs text-muted-foreground">per {product.unit}</p>
          </div>
          <Button size="sm" className="hover:scale-105 transition-transform">
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  )
}

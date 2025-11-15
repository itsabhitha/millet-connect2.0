import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Favorite } from "@/lib/consumer-data"

interface FavoritesSectionProps {
  favorites: Favorite[]
}

export function FavoritesSection({ favorites }: FavoritesSectionProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Your Favorites</h3>
      {favorites.length > 0 ? (
        <div className="space-y-3">
          {favorites.map((fav) => (
            <div key={fav.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium">{fav.productName}</p>
                <p className="text-sm text-muted-foreground">
                  {fav.seller} • {fav.category}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">₹{fav.price}</p>
                <Button size="sm" variant="outline" className="mt-1 bg-transparent">
                  Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-center py-8">No favorites yet. Start adding products!</p>
      )}
    </Card>
  )
}

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { FarmerProduct } from "@/lib/farmer-data"

interface InventoryTableProps {
  products: FarmerProduct[]
}

export function InventoryTable({ products }: InventoryTableProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Your Products</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold">Product</th>
              <th className="text-left py-3 px-4 font-semibold">Category</th>
              <th className="text-left py-3 px-4 font-semibold">Stock</th>
              <th className="text-left py-3 px-4 font-semibold">Price</th>
              <th className="text-left py-3 px-4 font-semibold">Sold</th>
              <th className="text-left py-3 px-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border hover:bg-muted/50">
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.description}</p>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs">
                    {product.category}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {product.quantity} {product.unit}
                </td>
                <td className="py-3 px-4 font-semibold">₹{product.price}</td>
                <td className="py-3 px-4">{product.sold}</td>
                <td className="py-3 px-4">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Edit
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

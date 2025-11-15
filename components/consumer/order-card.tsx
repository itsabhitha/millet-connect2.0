import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Order } from "@/lib/consumer-data"
import { orderStatusColors } from "@/lib/consumer-data"
import Link from "next/link"

interface OrderCardProps {
  order: Order
}

export function OrderCard({ order }: OrderCardProps) {
  const statusLabel = order.status.charAt(0).toUpperCase() + order.status.slice(1)

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-muted-foreground">Order ID</p>
          <p className="font-semibold text-lg">{order.id}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${orderStatusColors[order.status]}`}>
          {statusLabel}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <div>
              <p className="font-medium">{item.productName}</p>
              <p className="text-xs text-muted-foreground">
                {item.quantity} {item.unit} from {item.seller}
              </p>
            </div>
            <p className="font-semibold">₹{item.price * item.quantity}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-4 mb-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm text-muted-foreground">Order Date</p>
          <p className="font-medium">{order.orderDate.toLocaleDateString()}</p>
        </div>
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm text-muted-foreground">Total Amount</p>
          <p className="text-lg font-bold text-primary">₹{order.totalAmount}</p>
        </div>
        {order.deliveryDate && (
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">Delivered</p>
            <p className="font-medium">{order.deliveryDate.toLocaleDateString()}</p>
          </div>
        )}
      </div>

      <Link href={`/traceability?orderId=${order.id}`}>
        <Button variant="outline" className="w-full bg-transparent">
          View Traceability
        </Button>
      </Link>
    </Card>
  )
}

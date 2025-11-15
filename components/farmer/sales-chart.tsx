"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"
import type { SalesData } from "@/lib/farmer-data"

interface SalesChartProps {
  data: SalesData[]
}

export function SalesChart({ data }: SalesChartProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Sales Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis yAxisId="left" />
          <YAxis yAxisId="right" orientation="right" />
          <Tooltip />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="sales" stroke="#4E944F" name="Units Sold" />
          <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="#8C6A43" name="Revenue (₹)" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

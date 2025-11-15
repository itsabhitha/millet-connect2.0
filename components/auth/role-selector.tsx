"use client"

import type { UserRole } from "@/lib/auth-context"
import { Card } from "@/components/ui/card"

interface RoleSelectorProps {
  onSelect: (role: UserRole) => void
}

const roles: { value: UserRole; label: string; description: string }[] = [
  {
    value: "farmer",
    label: "Farmer",
    description: "Grow and sell millet directly",
  },
  {
    value: "consumer",
    label: "Consumer",
    description: "Buy fresh millet products",
  },
  {
    value: "fpo",
    label: "FPO",
    description: "Farmer Producer Organization",
  },
  {
    value: "startup",
    label: "Startup",
    description: "Process and innovate",
  },
]

export function RoleSelector({ onSelect }: RoleSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {roles.map((role) => (
        <Card
          key={role.value}
          className="p-6 cursor-pointer hover:border-primary hover:shadow-md transition-all"
          onClick={() => onSelect(role.value)}
        >
          <h3 className="font-semibold text-lg mb-2">{role.label}</h3>
          <p className="text-sm text-muted-foreground">{role.description}</p>
        </Card>
      ))}
    </div>
  )
}

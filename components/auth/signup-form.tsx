"use client"

import type React from "react"

import { useState } from "react"
import { useAuth, type UserRole } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { RoleSelector } from "./role-selector"

export function SignupForm() {
  const { signup, isLoading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [showRoleSelector, setShowRoleSelector] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedRole) {
      setShowRoleSelector(true)
      return
    }
    await signup(email, password, name, selectedRole)
  }

  return (
    <Card className="w-full max-w-md p-8">
      <h1 className="text-2xl font-bold mb-2">Join MilletConnect</h1>
      <p className="text-muted-foreground mb-6">Create your account to get started</p>

      {showRoleSelector && (
        <div className="mb-6">
          <h2 className="font-semibold mb-4">Select your role</h2>
          <RoleSelector
            onSelect={(role) => {
              setSelectedRole(role)
              setShowRoleSelector(false)
            }}
          />
        </div>
      )}

      {selectedRole && !showRoleSelector && (
        <div className="mb-4 p-3 bg-secondary rounded-lg">
          <p className="text-sm">
            Role: <span className="font-semibold capitalize">{selectedRole}</span>
          </p>
          <button onClick={() => setShowRoleSelector(true)} className="text-xs text-primary hover:underline mt-1">
            Change role
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Full Name</label>
          <Input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Password</label>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={isLoading || !selectedRole}>
          {isLoading ? "Creating account..." : "Sign Up"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-4">
        Already have an account?{" "}
        <a href="/login" className="text-primary hover:underline">
          Sign in
        </a>
      </p>
    </Card>
  )
}

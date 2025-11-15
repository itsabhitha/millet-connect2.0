"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import Link from "next/link"

export function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </Link>

        <div className="flex gap-4 items-center">
          {!user ? (
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-foreground">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm text-muted-foreground">
                <span className="font-semibold">{user.name}</span>
              </span>
              <Button onClick={logout} variant="outline" size="sm">
                Logout
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

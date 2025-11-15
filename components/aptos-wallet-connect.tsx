"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface AptosWalletConnectProps {
  onConnect?: (address: string) => void
  onDisconnect?: () => void
}

export function AptosWalletConnect({ onConnect, onDisconnect }: AptosWalletConnectProps) {
  const [walletAddress, setWalletAddress] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [petraInstalled, setPetraInstalled] = useState<boolean | null>(null)

  // Check if Petra Wallet is installed on mount
  useEffect(() => {
    const checkPetra = () => {
      const wallet = (window as any).aptos
      setPetraInstalled(!!wallet)
    }

    // Check immediately
    checkPetra()

    // Also check after a small delay in case wallet extension loads
    const timer = setTimeout(checkPetra, 500)
    return () => clearTimeout(timer)
  }, [])

  const connectWallet = async () => {
    setIsLoading(true)

    try {
      const wallet = (window as any).aptos

      if (!wallet) {
        setPetraInstalled(false)
        return
      }

      // Connect to Petra Wallet
      const response = await wallet.connect()
      const address = response.address

      if (address) {
        setWalletAddress(address)
        onConnect?.(address)
      }
    } catch (err) {
      console.error("Wallet connection error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = async () => {
    try {
      const wallet = (window as any).aptos
      if (wallet && wallet.disconnect) {
        await wallet.disconnect()
      }
      setWalletAddress(null)
      onDisconnect?.()
    } catch (err) {
      console.error("Disconnect error:", err)
    }
  }

  // Show red message if Petra is not installed
  if (petraInstalled === false) {
    return (
      <div className="border-2 border-red-500 bg-red-50 rounded-lg p-4">
        <p className="text-red-700 font-semibold text-sm">
          Petra Wallet not found — install to enable Aptos features.
        </p>
      </div>
    )
  }

  // Show connected state
  if (walletAddress) {
    return (
      <div className="flex flex-col gap-3">
        <div className="bg-green-50 border-2 border-green-500 p-4 rounded-lg">
          <p className="text-xs text-muted-foreground mb-2">Connected Address</p>
          <p className="font-mono text-sm font-semibold text-green-700">{walletAddress}</p>
        </div>
        <Button
          onClick={disconnectWallet}
          variant="outline"
          className="w-full"
        >
          Disconnect Wallet
        </Button>
      </div>
    )
  }

  // Show green button if Petra is installed
  return (
    <Button
      onClick={connectWallet}
      disabled={isLoading || petraInstalled === null}
      className="w-full bg-green-600 hover:bg-green-700 text-white"
    >
      {isLoading ? "Connecting..." : "Connect Aptos Wallet"}
    </Button>
  )
}

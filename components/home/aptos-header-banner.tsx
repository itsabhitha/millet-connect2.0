"use client"

import { AptosWalletConnect } from "@/components/aptos-wallet-connect"
import { AptosPingButton } from "@/components/aptos-ping-button"
import { useState } from "react"

export function AptosHeaderBanner() {
  const [isConnected, setIsConnected] = useState(false)

  return (
    <div className="w-full px-8 lg:px-16 py-6 bg-white border-b border-border">
      <div className="max-w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div>
          <h3 className="text-sm font-semibold mb-3 text-foreground">Connect Aptos Wallet</h3>
          <AptosWalletConnect
            onConnect={() => setIsConnected(true)}
            onDisconnect={() => setIsConnected(false)}
          />
        </div>

        {isConnected && (
          <div>
            <h3 className="text-sm font-semibold mb-3 text-foreground">Send Test Transaction</h3>
            <AptosPingButton />
          </div>
        )}
      </div>
    </div>
  )
}

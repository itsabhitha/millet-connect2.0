"use client"

import { useState } from "react"
import { AptosWalletConnect } from "@/components/aptos-wallet-connect"
import { AptosPingButton } from "@/components/aptos-ping-button"

export function AptosDemoSection() {
  const [isConnected, setIsConnected] = useState(false)

  return (
    <section className="w-full px-8 lg:px-16 py-20 bg-secondary/30 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3">Aptos Blockchain Demo</h2>
          <p className="text-lg text-muted-foreground">
            Experience Web3 integration with Aptos. Connect your Petra Wallet and send a test transaction on the Aptos testnet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Wallet Connect Section */}
          <div className="bg-card p-8 rounded-lg border border-border">
            <h3 className="text-xl font-semibold mb-1">Wallet Connection</h3>
            <p className="text-sm text-muted-foreground mb-6">Connect your Petra Wallet to get started</p>
            <AptosWalletConnect
              onConnect={() => setIsConnected(true)}
              onDisconnect={() => setIsConnected(false)}
            />
          </div>

          {/* Ping Transaction Section */}
          <div className="bg-card p-8 rounded-lg border border-border">
            <h3 className="text-xl font-semibold mb-1">Test Transaction</h3>
            <p className="text-sm text-muted-foreground mb-6">Send a simple transaction to test the network</p>
            {isConnected ? (
              <AptosPingButton />
            ) : (
              <div className="bg-muted/50 p-6 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Connect your wallet first to send transactions</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-lg">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Note:</span> This is a demo on the Aptos testnet. Make sure you have a Petra Wallet extension installed and some testnet APT tokens for transactions.
          </p>
        </div>
      </div>
    </section>
  )
}

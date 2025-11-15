"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function AptosPingButton() {
  const [isLoading, setIsLoading] = useState(false)
  const [transactionHash, setTransactionHash] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const sendPingTransaction = async () => {
    setIsLoading(true)
    setError(null)
    setTransactionHash(null)

    try {
      const wallet = (window as any).aptos

      if (!wallet) {
        throw new Error("Petra Wallet not found. Please install and connect Petra Wallet first.")
      }

      // Check if wallet is connected
      const account = await wallet.account()
      if (!account) {
        throw new Error("Wallet not connected. Please connect your wallet first.")
      }

      const payload = {
        type: "entry_function_payload",
        function: "0x1::aptos_coin::transfer",
        type_arguments: [],
        arguments: [account.address, "1"], // Transfer 1 Octa (smallest unit)
      }

      // Send transaction
      const response = await wallet.signAndSubmitTransaction(payload)

      if (response.hash) {
        setTransactionHash(response.hash)
        console.log("Transaction sent:", response.hash)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to send transaction"
      setError(errorMessage)
      console.error("Transaction error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-3">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {transactionHash && (
        <div className="bg-green-50 border border-green-300 rounded-lg p-3">
          <p className="text-sm text-muted-foreground mb-2">Transaction Sent</p>
          <p className="font-mono text-xs font-semibold truncate text-green-700">{transactionHash}</p>
          <p className="text-xs text-muted-foreground mt-2">
            View on{" "}
            <a
              href={`https://testnet.explorer.aptoslabs.com/txn/${transactionHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary"
            >
              Aptos Explorer
            </a>
          </p>
        </div>
      )}

      <Button
        onClick={sendPingTransaction}
        disabled={isLoading || !transactionHash}
        variant={transactionHash ? "outline" : "default"}
        className="w-full"
      >
        {isLoading ? "Sending..." : "Send Ping Transaction"}
      </Button>
    </div>
  )
}

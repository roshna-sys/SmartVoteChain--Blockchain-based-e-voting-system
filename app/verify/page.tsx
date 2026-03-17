"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Lock, CheckCircle, AlertCircle, Search } from "lucide-react"

interface VerificationResult {
  blockHash: string
  isValid: boolean
  candidateName: string
  timestamp: string
  previousHash: string
  chainValid: boolean
}

export default function VerifyPage() {
  const [blockHash, setBlockHash] = useState("")
  const [result, setResult] = useState<VerificationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setResult(null)
    setLoading(true)

    if (!blockHash.trim()) {
      setError("Please enter a block hash")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/verify/block", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockHash }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || "Verification failed")
      }

      const data = await response.json()
      setResult(data.result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">SmartVoteChain</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/tracking" className="text-sm text-text-secondary hover:text-foreground transition">
              Live Tracking
            </Link>
            <Link href="/results" className="text-sm text-text-secondary hover:text-foreground transition">
              Results
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2">Verify Block</h1>
          <p className="text-text-secondary">Enter a block hash to verify its authenticity on the blockchain</p>
        </div>

        {/* Verification Form */}
        <div className="glass p-8 rounded-lg mb-8">
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Block Hash</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
                <input
                  type="text"
                  value={blockHash}
                  onChange={(e) => setBlockHash(e.target.value)}
                  placeholder="Enter block hash (e.g., a7f3e9c2b1d4f6a8...)"
                  className="w-full pl-10 pr-4 py-2 bg-surface border border-surface-light rounded-lg focus:outline-none focus:border-primary transition font-mono text-sm"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Verifying..." : "Verify Block"}
            </button>
          </form>
        </div>

        {/* Verification Result */}
        {result && (
          <div
            className={`glass p-8 rounded-lg border ${result.isValid ? "border-accent/30" : "border-destructive/30"}`}
          >
            <div className="flex items-start gap-4 mb-6">
              {result.isValid ? (
                <>
                  <CheckCircle className="w-8 h-8 text-accent flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold text-accent">Block Verified</h2>
                    <p className="text-text-secondary">This block is valid and part of the blockchain</p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle className="w-8 h-8 text-destructive flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold text-destructive">Block Invalid</h2>
                    <p className="text-text-secondary">This block could not be verified</p>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-4 text-sm">
              <div className="p-4 bg-surface/50 rounded-lg">
                <p className="text-text-secondary mb-1">Block Hash</p>
                <code className="font-mono text-primary break-all">{result.blockHash}</code>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-surface/50 rounded-lg">
                  <p className="text-text-secondary mb-1">Candidate</p>
                  <p className="font-semibold">{result.candidateName}</p>
                </div>
                <div className="p-4 bg-surface/50 rounded-lg">
                  <p className="text-text-secondary mb-1">Chain Status</p>
                  <p className={`font-semibold ${result.chainValid ? "text-accent" : "text-destructive"}`}>
                    {result.chainValid ? "Valid" : "Invalid"}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-surface/50 rounded-lg">
                <p className="text-text-secondary mb-1">Timestamp</p>
                <p className="font-semibold">{new Date(result.timestamp).toLocaleString()}</p>
              </div>

              <div className="p-4 bg-surface/50 rounded-lg">
                <p className="text-text-secondary mb-1">Previous Block Hash</p>
                <code className="font-mono text-primary text-xs break-all">{result.previousHash}</code>
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 glass p-8 rounded-lg">
          <h2 className="text-xl font-bold mb-4">How to Verify a Block</h2>
          <ol className="space-y-3 text-sm text-text-secondary">
            <li className="flex gap-3">
              <span className="font-bold text-primary flex-shrink-0">1.</span>
              <span>Copy the block hash from your vote confirmation or the audit trail</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary flex-shrink-0">2.</span>
              <span>Paste it into the verification field above</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary flex-shrink-0">3.</span>
              <span>Click "Verify Block" to check its authenticity</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary flex-shrink-0">4.</span>
              <span>Review the verification result and blockchain status</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

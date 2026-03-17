"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Lock, Activity, TrendingUp, Shield, RefreshCw } from "lucide-react"

interface VoteUpdate {
  id: string
  candidateId: string
  candidateName: string
  timestamp: string
  blockHash: string
  status: "confirmed" | "pending"
}

interface BlockchainStatus {
  totalBlocks: number
  chainValid: boolean
  lastBlockHash: string
  verificationPercentage: number
}

export default function TrackingPage() {
  const [voteUpdates, setVoteUpdates] = useState<VoteUpdate[]>([])
  const [blockchainStatus, setBlockchainStatus] = useState<BlockchainStatus | null>(null)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date())

  useEffect(() => {
    fetchLiveData()

    if (!autoRefresh) return

    const interval = setInterval(() => {
      fetchLiveData()
    }, 3000)

    return () => clearInterval(interval)
  }, [autoRefresh])

  const fetchLiveData = async () => {
    try {
      const [updatesRes, statusRes] = await Promise.all([
        fetch("/api/tracking/live-votes"),
        fetch("/api/tracking/blockchain-status"),
      ])

      const updatesData = await updatesRes.json()
      const statusData = await statusRes.json()

      setVoteUpdates(updatesData.updates)
      setBlockchainStatus(statusData.status)
      setLastUpdate(new Date())
    } catch (err) {
      console.error("Failed to fetch live data:", err)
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
            <Link href="/results" className="text-sm text-text-secondary hover:text-foreground transition">
              Results
            </Link>
            <Link href="/vote" className="text-sm text-text-secondary hover:text-foreground transition">
              Vote
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Live Vote Tracking</h1>
            <p className="text-text-secondary">Real-time blockchain verification and vote monitoring</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                autoRefresh ? "bg-accent text-white" : "border border-border text-foreground hover:bg-surface"
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${autoRefresh ? "animate-spin" : ""}`} />
              {autoRefresh ? "Live" : "Paused"}
            </button>
          </div>
        </div>

        {/* Blockchain Status */}
        {blockchainStatus && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="glass p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary">Total Blocks</h3>
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div className="text-3xl font-bold">{blockchainStatus.totalBlocks}</div>
              <p className="text-xs text-text-secondary mt-2">Blocks in chain</p>
            </div>

            <div className="glass p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary">Chain Status</h3>
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div className={`text-lg font-bold ${blockchainStatus.chainValid ? "text-accent" : "text-destructive"}`}>
                {blockchainStatus.chainValid ? "Valid" : "Invalid"}
              </div>
              <p className="text-xs text-text-secondary mt-2">Blockchain integrity</p>
            </div>

            <div className="glass p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary">Verification</h3>
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div className="text-3xl font-bold">{blockchainStatus.verificationPercentage}%</div>
              <p className="text-xs text-text-secondary mt-2">Blocks verified</p>
            </div>

            <div className="glass p-6 rounded-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary">Last Update</h3>
                <Activity className="w-5 h-5 text-accent" />
              </div>
              <div className="text-sm font-bold">{lastUpdate.toLocaleTimeString()}</div>
              <p className="text-xs text-text-secondary mt-2">Updated just now</p>
            </div>
          </div>
        )}

        {/* Live Vote Stream */}
        <div className="glass p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Activity className="w-6 h-6 text-accent animate-pulse" />
            Live Vote Stream
          </h2>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {voteUpdates.length > 0 ? (
              voteUpdates.map((update) => (
                <div
                  key={update.id}
                  className="border border-surface-light/20 rounded-lg p-4 hover:bg-surface/30 transition animate-fade-in"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-3 h-3 rounded-full ${update.status === "confirmed" ? "bg-accent" : "bg-primary"}`}
                      />
                      <div>
                        <h3 className="font-semibold">{update.candidateName}</h3>
                        <p className="text-xs text-text-secondary">Vote received</p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        update.status === "confirmed" ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
                      }`}
                    >
                      {update.status === "confirmed" ? "Confirmed" : "Pending"}
                    </span>
                  </div>
                  <div className="text-xs text-text-secondary space-y-1">
                    <div>
                      <span className="text-text-secondary">Block Hash:</span>
                      <code className="ml-2 font-mono text-primary text-xs break-all">{update.blockHash}</code>
                    </div>
                    <div>{new Date(update.timestamp).toLocaleString()}</div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-text-secondary">
                <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Waiting for votes...</p>
              </div>
            )}
          </div>
        </div>

        {/* Blockchain Verification Details */}
        <div className="mt-8 glass p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Blockchain Verification Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Verification Process</h3>
              <div className="space-y-3 text-sm text-text-secondary">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Vote Submission</p>
                    <p>Voter submits their vote through the secure interface</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Cryptographic Hashing</p>
                    <p>Vote data is hashed using SHA-256 algorithm</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Block Creation</p>
                    <p>Vote is added to a new block with previous block reference</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold">
                    4
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Chain Verification</p>
                    <p>Block is verified and added to the immutable ledger</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Security Features</h3>
              <div className="space-y-3">
                <div className="p-3 bg-surface/50 rounded-lg border border-surface-light/20">
                  <p className="font-semibold text-sm mb-1">Immutability</p>
                  <p className="text-xs text-text-secondary">
                    Once recorded, votes cannot be altered or deleted without breaking the chain
                  </p>
                </div>
                <div className="p-3 bg-surface/50 rounded-lg border border-surface-light/20">
                  <p className="font-semibold text-sm mb-1">Transparency</p>
                  <p className="text-xs text-text-secondary">
                    All transactions are visible and verifiable by any participant
                  </p>
                </div>
                <div className="p-3 bg-surface/50 rounded-lg border border-surface-light/20">
                  <p className="font-semibold text-sm mb-1">Cryptographic Security</p>
                  <p className="text-xs text-text-secondary">
                    Each block is secured with cryptographic hashing and linked to previous blocks
                  </p>
                </div>
                <div className="p-3 bg-surface/50 rounded-lg border border-surface-light/20">
                  <p className="font-semibold text-sm mb-1">Voter Privacy</p>
                  <p className="text-xs text-text-secondary">
                    Voter identity is protected while maintaining vote verifiability
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

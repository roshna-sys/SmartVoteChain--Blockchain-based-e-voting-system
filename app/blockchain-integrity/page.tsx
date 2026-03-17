"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Lock, Link2, CheckCircle2, AlertCircle, Zap } from "lucide-react"

export default function BlockchainIntegrity() {
  const [blocks, setBlocks] = useState<any[]>([])
  const [chainStatus, setChainStatus] = useState("valid")
  const [integrityScore, setIntegrityScore] = useState(0)

  useEffect(() => {
    // Simulate blockchain blocks
    const simulatedBlocks = [
      {
        blockNumber: 1,
        hash: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
        previousHash: "0x0000000000000000000000000000000000000000000000000000000000000000",
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        transactions: 150,
        votes: 150,
        miner: "System",
        gasUsed: "2.5M",
        status: "confirmed",
      },
      {
        blockNumber: 2,
        hash: "0x2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q",
        previousHash: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
        timestamp: new Date(Date.now() - 2400000).toISOString(),
        transactions: 175,
        votes: 175,
        miner: "System",
        gasUsed: "2.8M",
        status: "confirmed",
      },
      {
        blockNumber: 3,
        hash: "0x3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r",
        previousHash: "0x2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q",
        timestamp: new Date(Date.now() - 1200000).toISOString(),
        transactions: 198,
        votes: 198,
        miner: "System",
        gasUsed: "3.1M",
        status: "confirmed",
      },
      {
        blockNumber: 4,
        hash: "0x4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s",
        previousHash: "0x3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r",
        timestamp: new Date(Date.now() - 600000).toISOString(),
        transactions: 162,
        votes: 162,
        miner: "System",
        gasUsed: "2.6M",
        status: "confirmed",
      },
      {
        blockNumber: 5,
        hash: "0x5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t",
        previousHash: "0x4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s",
        timestamp: new Date().toISOString(),
        transactions: 145,
        votes: 145,
        miner: "System",
        gasUsed: "2.3M",
        status: "pending",
      },
    ]

    setBlocks(simulatedBlocks)
    setIntegrityScore(99.8)
  }, [])

  const totalTransactions = blocks.reduce((sum, b) => sum + b.transactions, 0)
  const totalVotes = blocks.reduce((sum, b) => sum + b.votes, 0)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">SmartVoteChain</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/results" className="text-sm text-text-secondary hover:text-foreground transition">
              Results
            </Link>
            <Link href="/blockchain-integrity" className="text-sm text-primary font-semibold">
              Blockchain Integrity
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <Link2 className="w-8 h-8 text-accent" />
            Blockchain Integrity Dashboard
          </h1>
          <p className="text-text-secondary text-lg">
            Real-time visualization of blockchain validation and chain integrity
          </p>
        </div>

        {/* Chain Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Chain Status</h3>
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-accent capitalize">{chainStatus}</p>
            <p className="text-sm text-text-secondary mt-2">All blocks verified</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Integrity Score</h3>
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">{integrityScore}%</p>
            <p className="text-sm text-text-secondary mt-2">Chain validation</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Total Blocks</h3>
              <Link2 className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-accent">{blocks.length}</p>
            <p className="text-sm text-text-secondary mt-2">
              {blocks.filter((b) => b.status === "confirmed").length} confirmed
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="glass p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Total Transactions</h3>
            <p className="text-4xl font-bold text-primary">{totalTransactions.toLocaleString()}</p>
            <p className="text-sm text-text-secondary mt-2">Across all blocks</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <h3 className="font-semibold mb-4">Total Votes Recorded</h3>
            <p className="text-4xl font-bold text-accent">{totalVotes.toLocaleString()}</p>
            <p className="text-sm text-text-secondary mt-2">Immutably stored</p>
          </div>
        </div>

        {/* Block Chain Visualization */}
        <div className="glass p-8 rounded-lg mb-12">
          <h2 className="text-2xl font-bold mb-8">Block Chain Visualization</h2>

          {/* Block Chain */}
          <div className="space-y-4">
            {blocks.map((block, idx) => (
              <div key={idx}>
                <div className="flex items-start gap-4 p-6 bg-surface/50 rounded-lg hover:bg-surface/70 transition">
                  {/* Block Number */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <span className="font-bold text-primary">#{block.blockNumber}</span>
                    </div>
                  </div>

                  {/* Block Details */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-text-secondary mb-1">Block Hash</p>
                        <p className="font-mono text-sm text-accent break-all">{block.hash}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary mb-1">Previous Hash</p>
                        <p className="font-mono text-sm text-primary/70 break-all">{block.previousHash}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-xs text-text-secondary">Transactions</p>
                        <p className="font-semibold text-primary">{block.transactions}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Votes</p>
                        <p className="font-semibold text-accent">{block.votes}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Gas Used</p>
                        <p className="font-semibold text-primary">{block.gasUsed}</p>
                      </div>
                      <div>
                        <p className="text-xs text-text-secondary">Timestamp</p>
                        <p className="font-semibold text-primary">{new Date(block.timestamp).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex-shrink-0">
                    {block.status === "confirmed" ? (
                      <div className="flex items-center gap-2 px-3 py-1 bg-accent/20 text-accent rounded-full">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-xs font-semibold">Confirmed</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-xs font-semibold">Pending</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Chain Link */}
                {idx < blocks.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-primary to-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Integrity Verification */}
        <div className="p-8 bg-accent/10 border border-accent/30 rounded-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Blockchain Integrity Verification
          </h3>
          <ul className="space-y-3 text-sm text-text-secondary">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>All blocks are cryptographically linked via hash references</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Any tampering with a block would break the chain</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Consensus mechanism validates all new blocks before addition</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Real-time monitoring detects any integrity violations</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Complete audit trail available for all transactions</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}

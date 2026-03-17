"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Lock, Eye, EyeOff, Hash, Shield, CheckCircle2 } from "lucide-react"

export default function AnonymityDashboard() {
  const [anonymityMetrics, setAnonymityMetrics] = useState({
    maskedVoters: 0,
    hashIdGenerated: 0,
    identityProtection: 0,
    anonymityLevel: "High",
  })
  const [sampleVoters, setSampleVoters] = useState<any[]>([])
  const [showRealIds, setShowRealIds] = useState(false)

  useEffect(() => {
    // Simulate anonymity metrics
    setAnonymityMetrics({
      maskedVoters: 45230,
      hashIdGenerated: 45230,
      identityProtection: 99.8,
      anonymityLevel: "High",
    })

    // Generate sample voter data
    const samples = [
      {
        realId: "voter_12345",
        hashId: "0x7f3a9c2e1b4d8f6a5e9c2b1d4f8a3e7c",
        name: "John Doe",
        email: "john@example.com",
        voted: true,
        blockHash: "0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
      },
      {
        realId: "voter_67890",
        hashId: "0x9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b",
        name: "Jane Smith",
        email: "jane@example.com",
        voted: true,
        blockHash: "0x2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q",
      },
      {
        realId: "voter_11111",
        hashId: "0x3f4e5d6c7b8a9f0e1d2c3b4a5f6e7d8c",
        name: "Bob Johnson",
        email: "bob@example.com",
        voted: false,
        blockHash: "0x3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r",
      },
    ]
    setSampleVoters(samples)
  }, [])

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
            <Link href="/anonymity" className="text-sm text-primary font-semibold">
              Anonymity
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <Eye className="w-8 h-8 text-accent" />
            Voter Anonymity Dashboard
          </h1>
          <p className="text-text-secondary text-lg">
            How voter identities are masked and protected while maintaining blockchain transparency
          </p>
        </div>

        {/* Anonymity Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Masked Voters</h3>
              <EyeOff className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-accent">{anonymityMetrics.maskedVoters.toLocaleString()}</p>
            <p className="text-sm text-text-secondary mt-2">Identities protected</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Hash IDs Generated</h3>
              <Hash className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">{anonymityMetrics.hashIdGenerated.toLocaleString()}</p>
            <p className="text-sm text-text-secondary mt-2">Unique identifiers</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Identity Protection</h3>
              <Shield className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-3xl font-bold text-yellow-500">{anonymityMetrics.identityProtection}%</p>
            <p className="text-sm text-text-secondary mt-2">Protection level</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Anonymity Level</h3>
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-accent">{anonymityMetrics.anonymityLevel}</p>
            <p className="text-sm text-text-secondary mt-2">System rating</p>
          </div>
        </div>

        {/* How Anonymity Works */}
        <div className="glass p-8 rounded-lg mb-12">
          <h2 className="text-2xl font-bold mb-6">How Voter Anonymity Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-surface/50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                  1
                </div>
                <h3 className="font-semibold">Voter Registration</h3>
              </div>
              <p className="text-sm text-text-secondary">
                Voter registers with real identity for verification purposes only
              </p>
            </div>

            <div className="p-4 bg-surface/50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                  2
                </div>
                <h3 className="font-semibold">Hash ID Generation</h3>
              </div>
              <p className="text-sm text-text-secondary">System generates unique hash ID using cryptographic hashing</p>
            </div>

            <div className="p-4 bg-surface/50 rounded-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">
                  3
                </div>
                <h3 className="font-semibold">Vote Recording</h3>
              </div>
              <p className="text-sm text-text-secondary">
                Vote recorded on blockchain using hash ID, not real identity
              </p>
            </div>
          </div>
        </div>

        {/* Sample Voter Data */}
        <div className="glass p-8 rounded-lg mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Sample Voter Mapping</h2>
            <button
              onClick={() => setShowRealIds(!showRealIds)}
              className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg transition"
            >
              {showRealIds ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showRealIds ? "Hide" : "Show"} Real IDs
            </button>
          </div>

          <div className="space-y-4">
            {sampleVoters.map((voter, idx) => (
              <div key={idx} className="p-4 bg-surface/50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Real Identity */}
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Real Identity</p>
                    {showRealIds ? (
                      <>
                        <p className="font-mono text-sm text-primary">{voter.realId}</p>
                        <p className="text-sm text-text-secondary">{voter.name}</p>
                      </>
                    ) : (
                      <p className="font-mono text-sm text-text-secondary">••••••••••••••••</p>
                    )}
                  </div>

                  {/* Hash ID */}
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Hash ID (On Blockchain)</p>
                    <p className="font-mono text-sm text-accent break-all">{voter.hashId}</p>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-xs text-text-secondary mb-1">Voting Status</p>
                    <div className="flex items-center gap-2">
                      {voter.voted ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                          <span className="text-sm text-accent">Voted</span>
                        </>
                      ) : (
                        <>
                          <div className="w-4 h-4 border-2 border-text-secondary rounded-full" />
                          <span className="text-sm text-text-secondary">Pending</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Guarantees */}
        <div className="p-8 bg-accent/10 border border-accent/30 rounded-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Privacy Guarantees
          </h3>
          <ul className="space-y-3 text-sm text-text-secondary">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Real voter identities are never recorded on the blockchain</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Hash IDs are cryptographically generated and irreversible</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Vote content is never linked to voter identity on-chain</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>Blockchain remains transparent while voter privacy is maintained</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <span>End-to-end verifiability without compromising anonymity</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  )
}

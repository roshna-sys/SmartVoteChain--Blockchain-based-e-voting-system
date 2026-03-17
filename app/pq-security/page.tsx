"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Shield, Lock, Zap, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react"

export default function PQSecurityDashboard() {
  const [securityMetrics, setSecurityMetrics] = useState({
    quantumResistanceLevel: 0,
    encryptionStrength: 0,
    hybridSecurityStatus: "active",
    pqAlgorithms: [] as string[],
    lastUpdated: new Date(),
  })

  useEffect(() => {
    // Simulate PQ security metrics
    setSecurityMetrics({
      quantumResistanceLevel: 94,
      encryptionStrength: 98,
      hybridSecurityStatus: "active",
      pqAlgorithms: [
        "CRYSTALS-Dilithium (Lattice-based)",
        "Kyber-based Encryption",
        "SHA-256 (Traditional Hashing)",
        "Post-Quantum Key Exchange",
      ],
      lastUpdated: new Date(),
    })
  }, [])

  const threats = [
    {
      name: "Quantum Computing Threat",
      status: "Protected",
      level: "Critical",
      protection: "CRYSTALS-Dilithium",
    },
    {
      name: "Harvest Now, Decrypt Later",
      status: "Protected",
      level: "High",
      protection: "Hybrid Encryption",
    },
    {
      name: "Side-Channel Attacks",
      status: "Protected",
      level: "Medium",
      protection: "Constant-time Operations",
    },
    {
      name: "Key Extraction",
      status: "Protected",
      level: "High",
      protection: "Kyber-based KEM",
    },
  ]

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
            <Link href="/tracking" className="text-sm text-text-secondary hover:text-foreground transition">
              Tracking
            </Link>
            <Link href="/pq-security" className="text-sm text-primary font-semibold">
              PQ Security
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Post-Quantum Security Dashboard</h1>
          <p className="text-text-secondary text-lg">
            Real-time monitoring of quantum-resistant cryptography and security metrics
          </p>
        </div>

        {/* Security Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Quantum Resistance Level */}
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Quantum Resistance</h3>
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-accent">{securityMetrics.quantumResistanceLevel}%</div>
              <p className="text-sm text-text-secondary mt-1">System Protection Level</p>
            </div>
            <div className="w-full bg-surface rounded-full h-2">
              <div
                className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all duration-500"
                style={{ width: `${securityMetrics.quantumResistanceLevel}%` }}
              />
            </div>
          </div>

          {/* Encryption Strength */}
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Encryption Strength</h3>
              <Lock className="w-5 h-5 text-primary" />
            </div>
            <div className="mb-4">
              <div className="text-3xl font-bold text-primary">{securityMetrics.encryptionStrength}%</div>
              <p className="text-sm text-text-secondary mt-1">Cryptographic Strength</p>
            </div>
            <div className="w-full bg-surface rounded-full h-2">
              <div
                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                style={{ width: `${securityMetrics.encryptionStrength}%` }}
              />
            </div>
          </div>

          {/* Hybrid Security Status */}
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Hybrid Security</h3>
              <Zap className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="mb-4">
              <div className="text-lg font-bold text-yellow-500 capitalize">{securityMetrics.hybridSecurityStatus}</div>
              <p className="text-sm text-text-secondary mt-1">PQ + Traditional Crypto</p>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              <span className="text-sm">Both layers active</span>
            </div>
          </div>

          {/* Last Updated */}
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Last Updated</h3>
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div className="mb-4">
              <div className="text-sm font-mono text-primary">{securityMetrics.lastUpdated.toLocaleTimeString()}</div>
              <p className="text-sm text-text-secondary mt-1">Real-time monitoring</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm">Live</span>
            </div>
          </div>
        </div>

        {/* PQ Algorithms */}
        <div className="glass p-8 rounded-lg mb-12">
          <h2 className="text-2xl font-bold mb-6">Post-Quantum Algorithms in Use</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {securityMetrics.pqAlgorithms.map((algo, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-surface/50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">{algo.split("(")[0].trim()}</p>
                  <p className="text-sm text-text-secondary">{algo.split("(")[1]?.replace(")", "")}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Threat Protection */}
        <div className="glass p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Quantum Threat Protection Status</h2>
          <div className="space-y-4">
            {threats.map((threat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-surface/50 rounded-lg hover:bg-surface/70 transition"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex-shrink-0">
                    {threat.status === "Protected" ? (
                      <CheckCircle2 className="w-6 h-6 text-accent" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-destructive" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{threat.name}</p>
                    <p className="text-sm text-text-secondary">Protected by: {threat.protection}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      threat.level === "Critical"
                        ? "bg-destructive/20 text-destructive"
                        : threat.level === "High"
                          ? "bg-yellow-500/20 text-yellow-500"
                          : "bg-accent/20 text-accent"
                    }`}
                  >
                    {threat.level}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-accent/20 text-accent">
                    {threat.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Info */}
        <div className="mt-12 p-8 bg-primary/10 border border-primary/30 rounded-lg">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            About Post-Quantum Cryptography
          </h3>
          <p className="text-text-secondary mb-4">
            SmartVoteChain implements hybrid cryptography combining traditional SHA-256 hashing with post-quantum
            algorithms like CRYSTALS-Dilithium and Kyber-based encryption. This ensures protection against both current
            and future quantum computing threats.
          </p>
          <ul className="space-y-2 text-text-secondary text-sm">
            <li>• Lattice-based cryptography resistant to quantum attacks</li>
            <li>• Hybrid encryption for backward compatibility and future-proofing</li>
            <li>• Constant-time operations to prevent side-channel attacks</li>
            <li>• Regular security audits and algorithm updates</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

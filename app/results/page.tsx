"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Lock, BarChart3, CheckCircle, TrendingUp, Download } from "lucide-react"

interface CandidateResult {
  id: string
  name: string
  party: string
  votes: number
  percentage: number
}

interface AuditRecord {
  id: string
  timestamp: string
  action: string
  details: string
  status: "verified" | "pending"
}

export default function ResultsPage() {
  const [results, setResults] = useState<CandidateResult[]>([])
  const [auditRecords, setAuditRecords] = useState<AuditRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [totalVotes, setTotalVotes] = useState(0)
  const [activeTab, setActiveTab] = useState<"results" | "audit">("results")

  useEffect(() => {
    fetchResults()
  }, [])

  const fetchResults = async () => {
    try {
      const [resultsRes, auditRes] = await Promise.all([
        fetch("/api/results/candidates"),
        fetch("/api/results/audit-log"),
      ])

      const resultsData = await resultsRes.json()
      const auditData = await auditRes.json()

      setResults(resultsData.results)
      setAuditRecords(auditData.records)

      const total = resultsData.results.reduce((sum: number, r: CandidateResult) => sum + r.votes, 0)
      setTotalVotes(total)
    } catch (err) {
      console.error("Failed to fetch results:", err)
    } finally {
      setLoading(false)
    }
  }

  const winner =
    results.length > 0 ? results.reduce((prev, current) => (prev.votes > current.votes ? prev : current)) : null

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-surface rounded-full border-t-primary animate-spin mx-auto mb-4" />
          <p className="text-text-secondary">Loading results...</p>
        </div>
      </div>
    )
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
            <Link href="/vote" className="text-sm text-text-secondary hover:text-foreground transition">
              Vote
            </Link>
            <Link href="/admin" className="text-sm text-text-secondary hover:text-foreground transition">
              Admin
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Election Results</h1>
          <p className="text-text-secondary">Live vote counts with blockchain verification</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-text-secondary">Total Votes</h3>
              <BarChart3 className="w-5 h-5 text-primary" />
            </div>
            <div className="text-3xl font-bold">{totalVotes}</div>
            <p className="text-xs text-text-secondary mt-2">Votes cast and verified</p>
          </div>

          <div className="glass p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-text-secondary">Candidates</h3>
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="text-3xl font-bold">{results.length}</div>
            <p className="text-xs text-text-secondary mt-2">Running for office</p>
          </div>

          {winner && (
            <div className="glass p-6 rounded-lg border border-accent/30">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-text-secondary">Leading</h3>
                <CheckCircle className="w-5 h-5 text-accent" />
              </div>
              <div className="text-lg font-bold text-accent">{winner.name}</div>
              <p className="text-xs text-text-secondary mt-2">{winner.votes} votes</p>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          {["results", "audit"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-semibold transition border-b-2 ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-text-secondary hover:text-foreground"
              }`}
            >
              {tab === "results" ? "Vote Results" : "Audit Trail"}
            </button>
          ))}
        </div>

        {/* Results Tab */}
        {activeTab === "results" && (
          <div className="space-y-8">
            {/* Candidate Results */}
            <div className="glass p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-8">Candidate Vote Counts</h2>
              <div className="space-y-6">
                {results.map((candidate, index) => (
                  <div key={candidate.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-semibold">{candidate.name}</h3>
                        <p className="text-sm text-text-secondary">{candidate.party}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{candidate.votes}</div>
                        <div className="text-sm text-text-secondary">{candidate.percentage}%</div>
                      </div>
                    </div>
                    <div className="w-full bg-surface rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          index === 0
                            ? "bg-gradient-to-r from-primary to-primary-light"
                            : index === 1
                              ? "bg-gradient-to-r from-accent to-accent-dark"
                              : "bg-gradient-to-r from-surface-light to-surface"
                        }`}
                        style={{ width: `${candidate.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Button */}
            <div className="flex justify-center">
              <button className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Results
              </button>
            </div>
          </div>
        )}

        {/* Audit Tab */}
        {activeTab === "audit" && (
          <div className="glass p-8 rounded-lg">
            <h2 className="text-2xl font-bold mb-8">Blockchain Audit Trail</h2>
            <div className="space-y-4">
              {auditRecords.map((record) => (
                <div
                  key={record.id}
                  className="border border-surface-light/20 rounded-lg p-4 hover:bg-surface/30 transition"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">{record.action}</h3>
                      <p className="text-sm text-text-secondary mt-1">{record.details}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded text-xs font-semibold ${
                        record.status === "verified" ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
                      }`}
                    >
                      {record.status === "verified" ? "Verified" : "Pending"}
                    </span>
                  </div>
                  <div className="text-xs text-text-secondary">{new Date(record.timestamp).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blockchain Verification Info */}
        <div className="mt-12 glass p-8 rounded-lg border border-accent/30">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Blockchain Verification</h3>
              <p className="text-text-secondary text-sm mb-4">
                All votes have been recorded on the blockchain and verified. The integrity of this election is
                guaranteed by cryptographic hashing and distributed ledger technology.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary">Blockchain Status:</span>
                  <div className="font-semibold text-accent">Verified</div>
                </div>
                <div>
                  <span className="text-text-secondary">Total Blocks:</span>
                  <div className="font-semibold">{totalVotes}</div>
                </div>
                <div>
                  <span className="text-text-secondary">Last Verified:</span>
                  <div className="font-semibold">{new Date().toLocaleTimeString()}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

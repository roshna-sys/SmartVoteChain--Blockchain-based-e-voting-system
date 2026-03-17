"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Lock, LogOut, CheckCircle, Clock, AlertCircle } from "lucide-react"

interface Candidate {
  id: string
  name: string
  party: string
  description: string
  votes: number
}

interface VoteRecord {
  voterId: string
  candidateId: string
  timestamp: string
  blockHash: string
  previousHash: string
}

export default function VotePage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [voteSubmitted, setVoteSubmitted] = useState(false)
  const [blockchainRecord, setBlockchainRecord] = useState<VoteRecord | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/login")
      return
    }

    const userData = JSON.parse(storedUser)
    setUser(userData)

    // Fetch candidates
    fetchCandidates()
  }, [router])

  const fetchCandidates = async () => {
    try {
      const response = await fetch("/api/voting/candidates")
      const data = await response.json()
      setCandidates(data.candidates)
    } catch (err) {
      setError("Failed to load candidates")
    }
  }

  const handleVote = async () => {
    if (!selectedCandidate) {
      setError("Please select a candidate")
      return
    }

    if (user?.hasVoted) {
      setError("You have already voted")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/voting/cast-vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voterId: user.id,
          candidateId: selectedCandidate,
          voterEmail: user.email,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || "Failed to cast vote")
      }

      const data = await response.json()
      setBlockchainRecord(data.blockchainRecord)
      setVoteSubmitted(true)

      // Update user status
      const updatedUser = { ...user, hasVoted: true }
      localStorage.setItem("user", JSON.stringify(updatedUser))
      setUser(updatedUser)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to cast vote")
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <Clock className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-text-secondary">Loading...</p>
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
            <span className="text-sm text-text-secondary">Welcome, {user.fullName}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm border border-border text-foreground hover:bg-surface rounded-lg transition flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {voteSubmitted ? (
          // Vote Confirmation Screen
          <div className="max-w-2xl mx-auto">
            <div className="glass p-12 rounded-lg text-center">
              <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h1 className="text-3xl font-bold mb-4">Vote Submitted Successfully!</h1>
              <p className="text-text-secondary mb-8">
                Your vote has been recorded on the blockchain and cannot be altered.
              </p>

              {/* Blockchain Record */}
              {blockchainRecord && (
                <div className="bg-surface/50 p-6 rounded-lg mb-8 text-left">
                  <h2 className="font-semibold mb-4 text-accent">Blockchain Record</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Block Hash:</span>
                      <code className="text-primary font-mono text-xs break-all">{blockchainRecord.blockHash}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Previous Hash:</span>
                      <code className="text-primary font-mono text-xs break-all">{blockchainRecord.previousHash}</code>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Timestamp:</span>
                      <span>{new Date(blockchainRecord.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/results"
                  className="px-6 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition"
                >
                  View Results
                </Link>
                <Link
                  href="/"
                  className="px-6 py-2 border border-border text-foreground hover:bg-surface rounded-lg font-semibold transition"
                >
                  Return Home
                </Link>
              </div>
            </div>
          </div>
        ) : (
          // Voting Screen
          <div>
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Cast Your Vote</h1>
              <p className="text-text-secondary">
                Select your preferred candidate. Your vote will be recorded immutably on the blockchain.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {user.hasVoted && (
              <div className="mb-6 p-4 bg-accent/10 border border-accent/30 rounded-lg text-accent flex items-start gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>You have already voted in this election.</span>
              </div>
            )}

            {/* Candidates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  onClick={() => !user.hasVoted && setSelectedCandidate(candidate.id)}
                  className={`glass p-6 rounded-lg cursor-pointer transition transform hover:scale-105 ${
                    selectedCandidate === candidate.id
                      ? "ring-2 ring-primary border-primary"
                      : "hover:border-primary/50"
                  } ${user.hasVoted ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{candidate.name}</h3>
                      <p className="text-sm text-accent font-semibold">{candidate.party}</p>
                    </div>
                    {selectedCandidate === candidate.id && (
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-text-secondary text-sm mb-4">{candidate.description}</p>
                  <div className="text-xs text-text-secondary">
                    Current votes: <span className="text-primary font-semibold">{candidate.votes}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Vote Button */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={handleVote}
                disabled={loading || !selectedCandidate || user.hasVoted}
                className="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Submitting Vote..." : "Submit Vote"}
              </button>
              <Link
                href="/"
                className="px-8 py-3 border border-border text-foreground hover:bg-surface rounded-lg font-semibold transition"
              >
                Cancel
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

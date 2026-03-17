"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Lock, ArrowRight, CheckCircle2, AlertCircle, Clock } from "lucide-react"

export default function RevotePage() {
  const [voter, setVoter] = useState<any>(null)
  const [voteHistory, setVoteHistory] = useState<any[]>([])
  const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [candidates] = useState([
    { id: "1", name: "Alice Johnson", party: "Democratic Party", votes: 1250 },
    { id: "2", name: "Bob Smith", party: "Republican Party", votes: 980 },
    { id: "3", name: "Carol White", party: "Independent", votes: 650 },
  ])

  useEffect(() => {
    // Load voter data from localStorage
    const voterData = localStorage.getItem("currentVoter")
    if (voterData) {
      const voter = JSON.parse(voterData)
      setVoter(voter)

      // Load vote history
      const votes = JSON.parse(localStorage.getItem("voteHistory") || "[]")
      const voterVotes = votes.filter((v: any) => v.voterId === voter.id)
      setVoteHistory(voterVotes)
    }
  }, [])

  const handleRevote = async () => {
    if (!selectedCandidate || !voter) {
      setMessage("Please select a candidate")
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate revote submission
      const newVote = {
        voterId: voter.id,
        candidateId: selectedCandidate,
        timestamp: new Date().toISOString(),
        blockHash: `0x${Math.random().toString(16).slice(2)}`,
        version: (voteHistory.length || 0) + 1,
        status: "confirmed",
      }

      const votes = JSON.parse(localStorage.getItem("voteHistory") || "[]")
      votes.push(newVote)
      localStorage.setItem("voteHistory", JSON.stringify(votes))

      setVoteHistory([...voteHistory, newVote])
      setMessage("Vote updated successfully! Your new vote is now recorded on the blockchain.")
      setSelectedCandidate(null)

      setTimeout(() => setMessage(""), 5000)
    } catch (error) {
      setMessage("Error updating vote. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!voter) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-secondary mb-4">Please log in to access revote functionality</p>
          <Link href="/login" className="text-primary hover:text-primary-light transition">
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  const latestVote = voteHistory[voteHistory.length - 1]
  const electionStatus = "active"
  const timeRemaining = "2 hours 45 minutes"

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
            <Link href="/vote" className="text-sm text-text-secondary hover:text-foreground transition">
              Vote
            </Link>
            <Link href="/results" className="text-sm text-text-secondary hover:text-foreground transition">
              Results
            </Link>
            <Link href="/revote" className="text-sm text-primary font-semibold">
              Revote
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Change Your Vote</h1>
          <p className="text-text-secondary text-lg">
            You can modify your vote before the election closes. All vote versions remain immutable and auditable on the
            blockchain.
          </p>
        </div>

        {/* Election Status */}
        <div className="glass p-6 rounded-lg mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-secondary mb-1">Election Status</p>
              <p className="text-2xl font-bold capitalize flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                {electionStatus}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-text-secondary mb-1">Time Remaining</p>
              <p className="text-2xl font-bold text-accent">{timeRemaining}</p>
            </div>
          </div>
        </div>

        {/* Vote History */}
        {voteHistory.length > 0 && (
          <div className="glass p-8 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-6">Your Vote History</h2>
            <div className="space-y-4">
              {voteHistory.map((vote, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-surface/50 rounded-lg">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold">Vote Version {vote.version}</p>
                      <span className="text-xs text-text-secondary">{new Date(vote.timestamp).toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">
                      Candidate: {candidates.find((c) => c.id === vote.candidateId)?.name}
                    </p>
                    <p className="text-xs font-mono text-primary/70">Block: {vote.blockHash}</p>
                  </div>
                  {idx === voteHistory.length - 1 && (
                    <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-semibold">
                      Current
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Revote Form */}
        <div className="glass p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Select New Candidate</h2>

          {message && (
            <div
              className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
                message.includes("successfully")
                  ? "bg-accent/20 border border-accent/50"
                  : "bg-destructive/20 border border-destructive/50"
              }`}
            >
              {message.includes("successfully") ? (
                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              )}
              <p className="text-sm">{message}</p>
            </div>
          )}

          <div className="space-y-4 mb-8">
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                onClick={() => setSelectedCandidate(candidate.id)}
                className={`p-6 rounded-lg cursor-pointer transition border-2 ${
                  selectedCandidate === candidate.id
                    ? "border-primary bg-primary/10"
                    : "border-border bg-surface/50 hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">{candidate.name}</h3>
                    <p className="text-sm text-text-secondary">{candidate.party}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-text-secondary">Current Votes</p>
                    <p className="text-2xl font-bold text-accent">{candidate.votes}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleRevote}
            disabled={!selectedCandidate || isSubmitting}
            className="w-full py-3 bg-primary hover:bg-primary-dark disabled:bg-surface disabled:text-text-secondary text-white rounded-lg font-semibold transition flex items-center justify-center gap-2"
          >
            {isSubmitting ? "Updating Vote..." : "Update Vote"}
            {!isSubmitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-6 bg-primary/10 border border-primary/30 rounded-lg">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            How Revoting Works
          </h3>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li>• You can change your vote multiple times before the election closes</li>
            <li>• Each vote version is recorded immutably on the blockchain</li>
            <li>• Only your latest vote counts in the final tally</li>
            <li>• All previous votes remain auditable for transparency</li>
            <li>• Your voter identity remains anonymous throughout the process</li>
          </ul>
        </div>
      </main>
    </div>
  )
}

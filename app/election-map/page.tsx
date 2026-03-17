"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Lock, MapPin } from "lucide-react"

export default function ElectionMap() {
  const [regions, setRegions] = useState<any[]>([])

  useEffect(() => {
    // Simulate regional voting data
    setRegions([
      {
        id: "north",
        name: "Northern Region",
        voters: 15000,
        registered: 12500,
        voted: 9800,
        turnout: 78.4,
        leading: "Alice Johnson",
        votes: { alice: 4200, bob: 3100, carol: 2500 },
      },
      {
        id: "south",
        name: "Southern Region",
        voters: 12000,
        registered: 10200,
        voted: 7650,
        turnout: 75,
        leading: "Bob Smith",
        votes: { alice: 2800, bob: 3200, carol: 1650 },
      },
      {
        id: "east",
        name: "Eastern Region",
        voters: 18000,
        registered: 15500,
        voted: 11200,
        turnout: 72.3,
        leading: "Alice Johnson",
        votes: { alice: 5100, bob: 3500, carol: 2600 },
      },
      {
        id: "west",
        name: "Western Region",
        voters: 10000,
        registered: 8500,
        voted: 6200,
        turnout: 72.9,
        leading: "Carol White",
        votes: { alice: 2100, bob: 1800, carol: 2300 },
      },
      {
        id: "central",
        name: "Central Region",
        voters: 20000,
        registered: 17000,
        voted: 12800,
        turnout: 75.3,
        leading: "Alice Johnson",
        votes: { alice: 5800, bob: 4200, carol: 2800 },
      },
    ])
  }, [])

  const totalVoters = regions.reduce((sum, r) => sum + r.voters, 0)
  const totalRegistered = regions.reduce((sum, r) => sum + r.registered, 0)
  const totalVoted = regions.reduce((sum, r) => sum + r.voted, 0)
  const overallTurnout = ((totalVoted / totalRegistered) * 100).toFixed(1)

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
            <Link href="/election-map" className="text-sm text-primary font-semibold">
              Election Map
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <MapPin className="w-8 h-8 text-accent" />
            Multi-Region Election Map
          </h1>
          <p className="text-text-secondary text-lg">Voter turnout and results visualization across all regions</p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="glass p-6 rounded-lg">
            <p className="text-sm text-text-secondary mb-2">Total Voters</p>
            <p className="text-3xl font-bold text-primary">{totalVoters.toLocaleString()}</p>
          </div>
          <div className="glass p-6 rounded-lg">
            <p className="text-sm text-text-secondary mb-2">Registered</p>
            <p className="text-3xl font-bold text-accent">{totalRegistered.toLocaleString()}</p>
          </div>
          <div className="glass p-6 rounded-lg">
            <p className="text-sm text-text-secondary mb-2">Votes Cast</p>
            <p className="text-3xl font-bold text-primary">{totalVoted.toLocaleString()}</p>
          </div>
          <div className="glass p-6 rounded-lg">
            <p className="text-sm text-text-secondary mb-2">Overall Turnout</p>
            <p className="text-3xl font-bold text-accent">{overallTurnout}%</p>
          </div>
        </div>

        {/* Regional Map */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Regional Breakdown</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {regions.map((region) => (
              <div key={region.id} className="glass p-6 rounded-lg hover:border-primary/50 transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{region.name}</h3>
                    <p className="text-sm text-text-secondary flex items-center gap-1 mt-1">
                      <MapPin className="w-4 h-4" />
                      {region.voted.toLocaleString()} votes cast
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-accent">{region.turnout}%</p>
                    <p className="text-xs text-text-secondary">Turnout</p>
                  </div>
                </div>

                {/* Turnout Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-text-secondary mb-2">
                    <span>Voter Participation</span>
                    <span>
                      {region.voted} / {region.registered}
                    </span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-accent to-primary h-2 rounded-full"
                      style={{ width: `${region.turnout}%` }}
                    />
                  </div>
                </div>

                {/* Vote Distribution */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-text-secondary">Vote Distribution</p>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>Alice Johnson</span>
                      <span className="font-semibold text-primary">{region.votes.alice}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Bob Smith</span>
                      <span className="font-semibold text-primary">{region.votes.bob}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Carol White</span>
                      <span className="font-semibold text-primary">{region.votes.carol}</span>
                    </div>
                  </div>
                </div>

                {/* Leading Candidate */}
                <div className="mt-4 p-3 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-xs text-text-secondary mb-1">Leading Candidate</p>
                  <p className="font-semibold text-primary">{region.leading}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Turnout Comparison */}
        <div className="glass p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-6">Turnout Comparison</h2>
          <div className="space-y-4">
            {regions
              .sort((a, b) => b.turnout - a.turnout)
              .map((region) => (
                <div key={region.id} className="flex items-center gap-4">
                  <div className="w-32">
                    <p className="text-sm font-semibold truncate">{region.name}</p>
                  </div>
                  <div className="flex-1">
                    <div className="w-full bg-surface rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-accent to-primary h-3 rounded-full"
                        style={{ width: `${region.turnout}%` }}
                      />
                    </div>
                  </div>
                  <div className="w-16 text-right">
                    <p className="font-bold text-accent">{region.turnout}%</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </main>
    </div>
  )
}

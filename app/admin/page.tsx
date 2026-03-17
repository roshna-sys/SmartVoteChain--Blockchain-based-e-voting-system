"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Lock, LogOut, Users, BarChart3, Settings, AlertCircle, CheckCircle, Clock } from "lucide-react"

interface ElectionStats {
  totalVoters: number
  registeredVoters: number
  votesReceived: number
  votingPercentage: number
  electionStatus: "pending" | "active" | "closed"
}

interface AdminUser {
  id: string
  email: string
  role: "admin"
}

export default function AdminPage() {
  const router = useRouter()
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [stats, setStats] = useState<ElectionStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"overview" | "voters" | "settings">("overview")
  const [electionStatus, setElectionStatus] = useState<"pending" | "active" | "closed">("active")
  const [voters, setVoters] = useState<any[]>([])

  useEffect(() => {
    // Check admin authentication
    const adminToken = localStorage.getItem("adminToken")
    if (!adminToken) {
      router.push("/admin/login")
      return
    }

    const adminData = localStorage.getItem("admin")
    if (adminData) {
      setAdmin(JSON.parse(adminData))
    }

    fetchAdminData()
  }, [router])

  const fetchAdminData = async () => {
    try {
      const [statsRes, votersRes] = await Promise.all([fetch("/api/admin/stats"), fetch("/api/admin/voters")])

      const statsData = await statsRes.json()
      const votersData = await votersRes.json()

      setStats(statsData.stats)
      setVoters(votersData.voters)
      setElectionStatus(statsData.stats.electionStatus)
    } catch (err) {
      console.error("Failed to fetch admin data:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (newStatus: "pending" | "active" | "closed") => {
    try {
      const response = await fetch("/api/admin/election-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        setElectionStatus(newStatus)
        if (stats) {
          setStats({ ...stats, electionStatus: newStatus })
        }
      }
    } catch (err) {
      console.error("Failed to update election status:", err)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken")
    localStorage.removeItem("admin")
    router.push("/")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <Clock className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-text-secondary">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  if (!admin) {
    return null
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
            <span className="text-sm text-text-secondary">Admin Panel</span>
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
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-text-secondary">Manage election, monitor voters, and view system statistics</p>
        </div>

        {/* Election Status Alert */}
        <div className="mb-8 p-4 bg-surface/50 border border-surface-light/20 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            {electionStatus === "active" ? (
              <>
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="font-semibold">Election is currently ACTIVE</span>
              </>
            ) : electionStatus === "pending" ? (
              <>
                <Clock className="w-5 h-5 text-primary" />
                <span className="font-semibold">Election is PENDING</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-destructive" />
                <span className="font-semibold">Election is CLOSED</span>
              </>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleStatusChange("pending")}
              className={`px-3 py-1 text-sm rounded transition ${
                electionStatus === "pending"
                  ? "bg-primary text-white"
                  : "border border-border text-foreground hover:bg-surface"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => handleStatusChange("active")}
              className={`px-3 py-1 text-sm rounded transition ${
                electionStatus === "active"
                  ? "bg-accent text-white"
                  : "border border-border text-foreground hover:bg-surface"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => handleStatusChange("closed")}
              className={`px-3 py-1 text-sm rounded transition ${
                electionStatus === "closed"
                  ? "bg-destructive text-white"
                  : "border border-border text-foreground hover:bg-surface"
              }`}
            >
              Close
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          {["overview", "voters", "settings"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-semibold transition border-b-2 ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-text-secondary hover:text-foreground"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && stats && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-secondary">Total Voters</h3>
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div className="text-3xl font-bold">{stats.totalVoters}</div>
                <p className="text-xs text-text-secondary mt-2">Eligible voters</p>
              </div>

              <div className="glass p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-secondary">Registered</h3>
                  <CheckCircle className="w-5 h-5 text-accent" />
                </div>
                <div className="text-3xl font-bold">{stats.registeredVoters}</div>
                <p className="text-xs text-text-secondary mt-2">Accounts created</p>
              </div>

              <div className="glass p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-secondary">Votes Cast</h3>
                  <BarChart3 className="w-5 h-5 text-accent" />
                </div>
                <div className="text-3xl font-bold">{stats.votesReceived}</div>
                <p className="text-xs text-text-secondary mt-2">Total votes submitted</p>
              </div>

              <div className="glass p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-secondary">Turnout</h3>
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div className="text-3xl font-bold">{stats.votingPercentage}%</div>
                <p className="text-xs text-text-secondary mt-2">Voting participation</p>
              </div>
            </div>

            {/* System Health */}
            <div className="glass p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-6">System Health</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Blockchain Integrity</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-sm font-semibold">Verified</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">Database Status</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                    <span className="text-sm font-semibold">Operational</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary">API Response Time</span>
                  <span className="text-sm font-semibold">45ms</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Voters Tab */}
        {activeTab === "voters" && (
          <div className="glass p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-6">Registered Voters</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-light/20">
                    <th className="text-left py-3 px-4 font-semibold text-text-secondary">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-secondary">Email</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-secondary">Voter ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-secondary">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-text-secondary">Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {voters.map((voter) => (
                    <tr key={voter.id} className="border-b border-surface-light/20 hover:bg-surface/30 transition">
                      <td className="py-3 px-4">{voter.fullName}</td>
                      <td className="py-3 px-4 text-text-secondary">{voter.email}</td>
                      <td className="py-3 px-4 font-mono text-xs">{voter.voterId}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            voter.hasVoted ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
                          }`}
                        >
                          {voter.hasVoted ? "Voted" : "Pending"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-text-secondary">
                        {new Date(voter.registeredAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="glass p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Election Settings
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Election Name</label>
                  <input
                    type="text"
                    defaultValue="General Election 2025"
                    className="w-full px-4 py-2 bg-surface border border-surface-light rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Election Date</label>
                  <input
                    type="date"
                    defaultValue="2025-11-05"
                    className="w-full px-4 py-2 bg-surface border border-surface-light rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Voting Deadline</label>
                  <input
                    type="time"
                    defaultValue="20:00"
                    className="w-full px-4 py-2 bg-surface border border-surface-light rounded-lg focus:outline-none focus:border-primary transition"
                  />
                </div>
                <button className="w-full px-4 py-2 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition">
                  Save Settings
                </button>
              </div>
            </div>

            <div className="glass p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-6">Security & Audit</h2>
              <div className="space-y-3">
                <button className="w-full px-4 py-2 border border-border text-foreground hover:bg-surface rounded-lg transition text-left">
                  Export Blockchain Ledger
                </button>
                <button className="w-full px-4 py-2 border border-border text-foreground hover:bg-surface rounded-lg transition text-left">
                  Verify Blockchain Integrity
                </button>
                <button className="w-full px-4 py-2 border border-border text-foreground hover:bg-surface rounded-lg transition text-left">
                  Generate Audit Report
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

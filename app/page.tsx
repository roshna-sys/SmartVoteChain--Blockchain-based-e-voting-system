"use client"

import { useState } from "react"
import Link from "next/link"
import { Lock, CheckCircle, BarChart3, Shield } from "lucide-react"

export default function Home() {
  const [isDark, setIsDark] = useState(true)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">SmartVoteChain</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#features" className="text-sm text-text-secondary hover:text-foreground transition">
              Features
            </a>
            <a href="#how-it-works" className="text-sm text-text-secondary hover:text-foreground transition">
              How It Works
            </a>
            <Link href="/pq-security" className="text-sm text-text-secondary hover:text-foreground transition">
              PQ Security
            </Link>
            <Link href="/election-map" className="text-sm text-text-secondary hover:text-foreground transition">
              Election Map
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              Secure, Transparent, and <span className="gradient-text">Immutable Voting</span>
            </h1>
            <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto text-balance">
              Experience the future of democratic voting powered by blockchain technology. Every vote is recorded
              immutably, verified transparently, and protected with military-grade security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="px-8 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition transform hover:scale-105"
              >
                Register as Voter
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 border border-primary text-primary hover:bg-primary/10 rounded-lg font-semibold transition"
              >
                Login to Vote
              </Link>
              <Link
                href="/admin"
                className="px-8 py-3 border border-border text-foreground hover:bg-surface rounded-lg font-semibold transition"
              >
                Admin Portal
              </Link>
              <Link
                href="/revote"
                className="px-8 py-3 border border-accent text-accent hover:bg-accent/10 rounded-lg font-semibold transition"
              >
                Change Your Vote
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-16">
            {[
              { label: "Total Votes", value: "0", icon: "🗳️" },
              { label: "Registered Voters", value: "0", icon: "👥" },
              { label: "Transactions", value: "0", icon: "⛓️" },
              { label: "Uptime", value: "100%", icon: "✓" },
            ].map((stat, i) => (
              <div key={i} className="glass p-6 rounded-lg text-center">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-surface/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why SmartVoteChain?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Immutable Records", desc: "Votes recorded on blockchain cannot be altered" },
              {
                icon: Lock,
                title: "Privacy Protected",
                desc: "Voter identity remains confidential while votes are verified",
              },
              { icon: CheckCircle, title: "Transparent", desc: "All transactions verifiable by anyone" },
              { icon: BarChart3, title: "Real-time Results", desc: "Live vote counting with instant verification" },
            ].map((feature, i) => (
              <div key={i} className="glass p-6 rounded-lg hover:border-primary/50 transition">
                <feature.icon className="w-8 h-8 text-accent mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { step: "1", title: "Register", desc: "Create your voter account securely" },
              { step: "2", title: "Authenticate", desc: "Login with your credentials" },
              { step: "3", title: "Vote", desc: "Cast your vote on the blockchain" },
              { step: "4", title: "Verify", desc: "View results with blockchain proof" },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="glass p-6 rounded-lg text-center">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-text-secondary">{item.desc}</p>
                </div>
                {i < 3 && <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-primary/30" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 bg-surface/30">
        <div className="max-w-6xl mx-auto text-center text-text-secondary text-sm">
          <p>SmartVoteChain © 2025 - Secure Voting Powered by Blockchain</p>
        </div>
      </footer>
    </div>
  )
}

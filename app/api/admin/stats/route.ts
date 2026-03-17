import { NextResponse } from "next/server"

export async function GET() {
  // Simulated statistics
  const stats = {
    totalVoters: 5000,
    registeredVoters: 3847,
    votesReceived: 2156,
    votingPercentage: 56,
    electionStatus: "active" as const,
  }

  return NextResponse.json({ stats })
}

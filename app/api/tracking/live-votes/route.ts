import { NextResponse } from "next/server"

export async function GET() {
  // Simulated live vote stream
  const updates = [
    {
      id: "vote-001",
      candidateId: "candidate-1",
      candidateName: "Alice Johnson",
      timestamp: new Date(Date.now() - 5000).toISOString(),
      blockHash: "a7f3e9c2b1d4f6a8e9c2b1d4f6a8e9c2b1d4f6a",
      status: "confirmed" as const,
    },
    {
      id: "vote-002",
      candidateId: "candidate-2",
      candidateName: "Bob Smith",
      timestamp: new Date(Date.now() - 3000).toISOString(),
      blockHash: "b8g4f0d3c2e5g7b9f0d3c2e5g7b9f0d3c2e5g7b",
      status: "confirmed" as const,
    },
    {
      id: "vote-003",
      candidateId: "candidate-1",
      candidateName: "Alice Johnson",
      timestamp: new Date(Date.now() - 1000).toISOString(),
      blockHash: "c9h5g1e4d3f6h8c0g1e4d3f6h8c0g1e4d3f6h8c",
      status: "pending" as const,
    },
  ]

  return NextResponse.json({
    updates,
  })
}

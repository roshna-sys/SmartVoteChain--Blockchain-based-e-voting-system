import { type NextRequest, NextResponse } from "next/server"

// Simulated blockchain ledger
const blockchainLedger: any[] = []
let previousBlockHash = "0000000000000000000000000000000000000000"

// Simple hash function for simulation
function generateHash(data: string): string {
  let hash = 0
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16).padStart(40, "0")
}

export async function POST(request: NextRequest) {
  try {
    const { voterId, candidateId, voterEmail } = await request.json()

    if (!voterId || !candidateId) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    // Check if voter has already voted
    const existingVote = blockchainLedger.find((record) => record.voterId === voterId)
    if (existingVote) {
      return NextResponse.json({ message: "Voter has already cast a vote" }, { status: 409 })
    }

    // Create blockchain record
    const timestamp = new Date().toISOString()
    const voteData = `${voterId}:${candidateId}:${timestamp}`
    const blockHash = generateHash(voteData)

    const voteRecord = {
      voterId,
      candidateId,
      timestamp,
      blockHash,
      previousHash: previousBlockHash,
      voterEmail,
    }

    // Add to blockchain ledger
    blockchainLedger.push(voteRecord)
    previousBlockHash = blockHash

    return NextResponse.json(
      {
        message: "Vote cast successfully",
        blockchainRecord: voteRecord,
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ message: "Failed to cast vote" }, { status: 500 })
  }
}

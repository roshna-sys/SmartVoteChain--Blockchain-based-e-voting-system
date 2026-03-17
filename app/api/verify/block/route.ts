import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { blockHash } = await request.json()

    if (!blockHash) {
      return NextResponse.json({ message: "Block hash is required" }, { status: 400 })
    }

    // Simulated verification
    const isValid = blockHash.length === 40 && /^[a-f0-9]+$/.test(blockHash)

    const result = {
      blockHash,
      isValid,
      candidateName: isValid ? "Alice Johnson" : "Unknown",
      timestamp: new Date().toISOString(),
      previousHash: "b8g4f0d3c2e5g7b9f0d3c2e5g7b9f0d3c2e5g7b",
      chainValid: isValid,
    }

    return NextResponse.json({ result }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ message: "Verification failed" }, { status: 500 })
  }
}

import { NextResponse } from "next/server"

// This would be populated by cast-vote endpoint
const blockchainLedger: any[] = []

export async function GET() {
  return NextResponse.json({
    blockchain: blockchainLedger,
    totalBlocks: blockchainLedger.length,
  })
}

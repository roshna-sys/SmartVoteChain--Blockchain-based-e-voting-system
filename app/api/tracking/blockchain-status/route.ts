import { NextResponse } from "next/server"

export async function GET() {
  const status = {
    totalBlocks: 2156,
    chainValid: true,
    lastBlockHash: "c9h5g1e4d3f6h8c0g1e4d3f6h8c0g1e4d3f6h8c",
    verificationPercentage: 100,
  }

  return NextResponse.json({
    status,
  })
}

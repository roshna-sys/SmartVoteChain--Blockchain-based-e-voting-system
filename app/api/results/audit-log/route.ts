import { NextResponse } from "next/server"

export async function GET() {
  const records = [
    {
      id: "audit-001",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      action: "Vote Cast",
      details: "Voter VID-0001-0001 cast vote for Alice Johnson",
      status: "verified" as const,
    },
    {
      id: "audit-002",
      timestamp: new Date(Date.now() - 3300000).toISOString(),
      action: "Block Created",
      details: "Block #1847 added to blockchain with vote record",
      status: "verified" as const,
    },
    {
      id: "audit-003",
      timestamp: new Date(Date.now() - 3000000).toISOString(),
      action: "Vote Cast",
      details: "Voter VID-0002-0002 cast vote for Bob Smith",
      status: "verified" as const,
    },
    {
      id: "audit-004",
      timestamp: new Date(Date.now() - 2700000).toISOString(),
      action: "Blockchain Verified",
      details: "All blocks verified and integrity confirmed",
      status: "verified" as const,
    },
    {
      id: "audit-005",
      timestamp: new Date(Date.now() - 2400000).toISOString(),
      action: "Vote Cast",
      details: "Voter VID-0003-0003 cast vote for Carol Williams",
      status: "verified" as const,
    },
    {
      id: "audit-006",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      action: "Results Updated",
      details: "Vote tallies updated and published",
      status: "verified" as const,
    },
    {
      id: "audit-007",
      timestamp: new Date(Date.now() - 900000).toISOString(),
      action: "Audit Report Generated",
      details: "Complete audit trail exported for verification",
      status: "verified" as const,
    },
  ]

  return NextResponse.json({
    records,
  })
}

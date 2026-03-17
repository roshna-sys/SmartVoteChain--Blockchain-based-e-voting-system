import { NextResponse } from "next/server"

export async function GET() {
  // Simulated voter data
  const voters = [
    {
      id: "voter-001",
      fullName: "John Smith",
      email: "john@example.com",
      voterId: "VID-0001-0001",
      registeredAt: "2025-10-15T10:30:00Z",
      hasVoted: true,
    },
    {
      id: "voter-002",
      fullName: "Sarah Johnson",
      email: "sarah@example.com",
      voterId: "VID-0002-0002",
      registeredAt: "2025-10-16T14:20:00Z",
      hasVoted: false,
    },
    {
      id: "voter-003",
      fullName: "Michael Brown",
      email: "michael@example.com",
      voterId: "VID-0003-0003",
      registeredAt: "2025-10-17T09:15:00Z",
      hasVoted: true,
    },
    {
      id: "voter-004",
      fullName: "Emily Davis",
      email: "emily@example.com",
      voterId: "VID-0004-0004",
      registeredAt: "2025-10-18T16:45:00Z",
      hasVoted: false,
    },
    {
      id: "voter-005",
      fullName: "David Wilson",
      email: "david@example.com",
      voterId: "VID-0005-0005",
      registeredAt: "2025-10-19T11:00:00Z",
      hasVoted: true,
    },
  ]

  return NextResponse.json({ voters })
}

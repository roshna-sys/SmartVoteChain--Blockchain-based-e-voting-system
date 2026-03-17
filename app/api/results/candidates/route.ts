import { NextResponse } from "next/server"

export async function GET() {
  const results = [
    {
      id: "candidate-1",
      name: "Alice Johnson",
      party: "Progressive Alliance",
      votes: 1847,
      percentage: 42,
    },
    {
      id: "candidate-2",
      name: "Bob Smith",
      party: "Conservative Coalition",
      votes: 1623,
      percentage: 37,
    },
    {
      id: "candidate-3",
      name: "Carol Williams",
      party: "Green Party",
      votes: 892,
      percentage: 20,
    },
    {
      id: "candidate-4",
      name: "David Brown",
      party: "Independent",
      votes: 138,
      percentage: 3,
    },
  ]

  return NextResponse.json({
    results,
  })
}

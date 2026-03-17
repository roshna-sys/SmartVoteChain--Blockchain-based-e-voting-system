import { NextResponse } from "next/server"

const candidates = [
  {
    id: "candidate-1",
    name: "Alice Johnson",
    party: "Progressive Alliance",
    description: "Focused on education reform and environmental sustainability",
    votes: 1250,
  },
  {
    id: "candidate-2",
    name: "Bob Smith",
    party: "Conservative Coalition",
    description: "Emphasizes economic growth and fiscal responsibility",
    votes: 1180,
  },
  {
    id: "candidate-3",
    name: "Carol Williams",
    party: "Green Party",
    description: "Dedicated to climate action and renewable energy",
    votes: 890,
  },
  {
    id: "candidate-4",
    name: "David Brown",
    party: "Independent",
    description: "Advocates for transparency and grassroots democracy",
    votes: 650,
  },
]

export async function GET() {
  return NextResponse.json({
    candidates,
  })
}

import { type NextRequest, NextResponse } from "next/server"

// Simulated database (in production, this would be a real database)
const registeredVoters: Record<string, any> = {
  "demo@example.com": {
    id: "demo-voter-001",
    fullName: "Demo Voter",
    email: "demo@example.com",
    voterId: "VID-DEMO-0001",
    password: Buffer.from("demo1234").toString("base64"),
    registeredAt: new Date().toISOString(),
    hasVoted: false,
  },
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    const voter = registeredVoters[email]

    if (!voter) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    const decodedPassword = Buffer.from(voter.password, "base64").toString()
    if (decodedPassword !== password) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    // Generate a simple token (in production, use JWT)
    const token = Buffer.from(`${email}:${Date.now()}`).toString("base64")

    return NextResponse.json(
      {
        message: "Login successful",
        token,
        user: {
          id: voter.id,
          fullName: voter.fullName,
          email: voter.email,
          voterId: voter.voterId,
          hasVoted: voter.hasVoted,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ message: "Login failed" }, { status: 500 })
  }
}

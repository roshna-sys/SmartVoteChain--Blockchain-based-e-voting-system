import { type NextRequest, NextResponse } from "next/server"

// Simulated database of registered voters
const registeredVoters: Record<string, any> = {}

export async function POST(request: NextRequest) {
  try {
    const { fullName, email, voterId, password } = await request.json()

    // Validation
    if (!fullName || !email || !voterId || !password) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    // Check if voter already exists
    if (registeredVoters[email]) {
      return NextResponse.json({ message: "Voter already registered" }, { status: 409 })
    }

    // Store voter (in production, this would be a database)
    registeredVoters[email] = {
      id: Math.random().toString(36).substr(2, 9),
      fullName,
      email,
      voterId,
      password: Buffer.from(password).toString("base64"), // Simple encoding (not secure for production)
      registeredAt: new Date().toISOString(),
      hasVoted: false,
    }

    return NextResponse.json(
      {
        message: "Registration successful",
        voter: {
          id: registeredVoters[email].id,
          fullName,
          email,
          voterId,
        },
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ message: "Registration failed" }, { status: 500 })
  }
}

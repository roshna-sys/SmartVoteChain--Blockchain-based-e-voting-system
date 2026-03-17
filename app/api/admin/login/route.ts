import { type NextRequest, NextResponse } from "next/server"

// Simulated admin database
const adminUsers: Record<string, any> = {
  "admin@example.com": {
    id: "admin-001",
    email: "admin@example.com",
    password: Buffer.from("admin1234").toString("base64"),
    role: "admin",
  },
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    const admin = adminUsers[email]

    if (!admin) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    const decodedPassword = Buffer.from(admin.password, "base64").toString()
    if (decodedPassword !== password) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    const token = Buffer.from(`${email}:${Date.now()}:admin`).toString("base64")

    return NextResponse.json(
      {
        message: "Login successful",
        token,
        admin: {
          id: admin.id,
          email: admin.email,
          role: admin.role,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ message: "Login failed" }, { status: 500 })
  }
}

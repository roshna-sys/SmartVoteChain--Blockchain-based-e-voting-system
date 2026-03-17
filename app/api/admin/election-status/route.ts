import { type NextRequest, NextResponse } from "next/server"

let currentStatus: "pending" | "active" | "closed" = "active"

export async function POST(request: NextRequest) {
  try {
    const { status } = await request.json()

    if (!["pending", "active", "closed"].includes(status)) {
      return NextResponse.json({ message: "Invalid status" }, { status: 400 })
    }

    currentStatus = status

    return NextResponse.json(
      {
        message: "Election status updated",
        status: currentStatus,
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ message: "Failed to update status" }, { status: 500 })
  }
}

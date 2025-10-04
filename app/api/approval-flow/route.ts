import { NextResponse } from "next/server"
import { db, type Role } from "@/lib/mock-db"

export async function GET() {
  return NextResponse.json(db.approvalFlow)
}

export async function PUT(req: Request) {
  const body = await req.json()
  const { sequence } = body as { sequence: Role[] }
  db.approvalFlow.sequence = sequence
  return NextResponse.json(db.approvalFlow)
}

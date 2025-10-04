import { NextResponse } from "next/server"
import { db, genId, type User, type Role } from "@/lib/mock-db"

export async function GET() {
  return NextResponse.json(db.users)
}

export async function POST(req: Request) {
  const body = await req.json()
  const { name, email, role, managerId } = body as {
    name: string
    email: string
    role: Role
    managerId?: string | null
  }
  const user: User = { id: genId("u"), name, email, role, managerId: managerId ?? null }
  db.users.push(user)
  return NextResponse.json(user, { status: 201 })
}

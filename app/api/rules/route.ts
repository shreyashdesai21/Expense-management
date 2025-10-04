import { NextResponse } from "next/server"
import { db, type ApprovalRules, type Role } from "@/lib/mock-db"

export async function GET() {
  return NextResponse.json(db.rules)
}

export async function PUT(req: Request) {
  const body = await req.json()
  const { percentageRequired, specificApprover, hybrid } = body as {
    percentageRequired?: number
    specificApprover?: Role | null
    hybrid?: boolean
  }
  const next: ApprovalRules = {
    percentageRequired: percentageRequired ?? db.rules.percentageRequired,
    specificApprover: typeof specificApprover === "undefined" ? db.rules.specificApprover : specificApprover,
    hybrid: typeof hybrid === "undefined" ? db.rules.hybrid : hybrid,
  }
  db.rules = next
  return NextResponse.json(db.rules)
}

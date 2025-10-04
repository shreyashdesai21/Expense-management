import { NextResponse } from "next/server"
import { db, type Role } from "@/lib/mock-db"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const role = (searchParams.get("role") ?? "Manager") as Role

  const pending = db.expenses.filter((e) => e.status === "Pending" && e.approvers[e.currentApproverIndex] === role)
  return NextResponse.json(pending)
}

export async function PATCH(req: Request) {
  const body = await req.json()
  const { expenseId, action, comment, actorRole } = body as {
    expenseId: string
    action: "approve" | "reject"
    comment?: string
    actorRole: Role
  }

  const exp = db.expenses.find((e) => e.id === expenseId)
  if (!exp) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const expected = exp.approvers[exp.currentApproverIndex]
  if (expected !== actorRole || exp.status !== "Pending") {
    return NextResponse.json({ error: "Invalid actor or status" }, { status: 400 })
  }

  if (action === "reject") {
    exp.status = "Rejected"
    exp.rejectionComment = comment ?? ""
    return NextResponse.json({ status: "Rejected" })
  }

  // approve path
  const hasNext = exp.currentApproverIndex < exp.approvers.length - 1
  if (hasNext) {
    exp.currentApproverIndex += 1
    // Keep Pending status, just moves to next approver
    return NextResponse.json({ status: "MovedNext", nextApprover: exp.approvers[exp.currentApproverIndex] })
  } else {
    exp.status = "Approved"
    return NextResponse.json({ status: "Approved" })
  }
}

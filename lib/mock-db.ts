export type Role = "Employee" | "Manager" | "Admin" | "Finance" | "Director"

export interface User {
  id: string
  name: string
  email: string
  role: Role
  managerId?: string | null
}

export interface ApprovalRules {
  percentageRequired?: number // 0-100
  specificApprover?: Role | null
  hybrid?: boolean
}

export interface ApprovalFlow {
  sequence: Role[] // ordered roles e.g., ["Manager","Finance","Director"]
}

export type ExpenseStatus = "Pending" | "Approved" | "Rejected"

export interface Expense {
  id: string
  userId: string
  employeeName: string
  description: string
  category: string
  amount: number
  currency: string
  companyCurrency: string
  convertedAmount: number
  date: string // ISO
  status: ExpenseStatus
  approvers: Role[]
  currentApproverIndex: number // index into approvers
  receiptUrl?: string
  rejectionComment?: string
}

interface DB {
  users: User[]
  expenses: Expense[]
  approvalFlow: ApprovalFlow
  rules: ApprovalRules
}

declare global {
  // eslint-disable-next-line no-var
  var __mockDb: DB | undefined
}

function seedDb(): DB {
  const users: User[] = [
    { id: "u1", name: "Alice Johnson", email: "alice@acme.com", role: "Employee", managerId: "u3" },
    { id: "u2", name: "Bob Smith", email: "bob@acme.com", role: "Employee", managerId: "u3" },
    { id: "u3", name: "Mia Manager", email: "mia@acme.com", role: "Manager" },
    { id: "u4", name: "Frank Finance", email: "frank@acme.com", role: "Finance" },
    { id: "u5", name: "Derek Director", email: "derek@acme.com", role: "Director" },
    { id: "u6", name: "Anya Admin", email: "anya@acme.com", role: "Admin" },
  ]

  const approvalFlow: ApprovalFlow = { sequence: ["Manager", "Finance", "Director"] }
  const rules: ApprovalRules = { percentageRequired: 60, specificApprover: "Director", hybrid: false }

  const expenses: Expense[] = [
    {
      id: "e1",
      userId: "u1",
      employeeName: "Alice Johnson",
      description: "Client dinner",
      category: "Meals",
      amount: 124.5,
      currency: "USD",
      companyCurrency: "USD",
      convertedAmount: 124.5,
      date: new Date().toISOString(),
      status: "Pending",
      approvers: approvalFlow.sequence,
      currentApproverIndex: 0,
      receiptUrl: "/placeholder.jpg",
    },
    {
      id: "e2",
      userId: "u2",
      employeeName: "Bob Smith",
      description: "Taxi ride",
      category: "Transport",
      amount: 48.25,
      currency: "USD",
      companyCurrency: "USD",
      convertedAmount: 48.25,
      date: new Date().toISOString(),
      status: "Pending",
      approvers: approvalFlow.sequence,
      currentApproverIndex: 0,
      receiptUrl: "/placeholder.jpg",
    },
  ]

  return { users, expenses, approvalFlow, rules }
}

export const db: DB = globalThis.__mockDb ?? (globalThis.__mockDb = seedDb())

export function genId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`
}

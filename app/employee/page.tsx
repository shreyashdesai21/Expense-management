"use client"

import AppShell from "@/components/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExpenseSubmissionDrawer } from "@/components/employee/expense-submission-drawer"
import { ExpenseTable } from "@/components/employee/expense-table"
import { EmployeeStats } from "@/components/employee/employee-stats"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function EmployeePage() {
  const { mutate } = useSWR("/api/expenses?userId=u1", fetcher)

  return (
    <AppShell>
      <div className="grid gap-6">
        <EmployeeStats />

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle className="text-pretty">Submit Expense</CardTitle>
              <CardDescription>Upload receipt and auto-extract details.</CardDescription>
            </div>
            <ExpenseSubmissionDrawer onSubmitted={() => mutate()} />
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-pretty">Your Expense History</CardTitle>
            <CardDescription>Click an expense to see details.</CardDescription>
          </CardHeader>
          <CardContent>
            <ExpenseTable />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

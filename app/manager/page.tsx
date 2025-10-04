"use client"

import AppShell from "@/components/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ApprovalsTable } from "@/components/manager/approvals-table"

export default function ManagerPage() {
  return (
    <AppShell>
      <Card>
        <CardHeader>
          <CardTitle className="text-pretty">Waiting for your approval</CardTitle>
          <CardDescription>Review and approve or reject incoming expenses.</CardDescription>
        </CardHeader>
        <CardContent>
          <ApprovalsTable role="Manager" />
        </CardContent>
      </Card>
    </AppShell>
  )
}

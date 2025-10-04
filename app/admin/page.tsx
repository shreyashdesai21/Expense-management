"use client"

import useSWR from "swr"
import AppShell from "@/components/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { UserFormDialog } from "@/components/admin/user-form-dialog"
import { ApprovalConfigurator } from "@/components/admin/approval-configurator"
import { Skeleton } from "@/components/ui/skeleton"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function AdminPage() {
  const { data: users, isLoading: usersLoading, mutate } = useSWR("/api/users", fetcher)

  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-pretty">Role & User Management</CardTitle>
            <CardDescription>Create users and assign roles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <UserFormDialog onCreated={() => mutate()} />
            <div className="max-h-64 overflow-auto space-y-2">
              {usersLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                  <Skeleton className="h-8 w-full" />
                </div>
              ) : (
                users?.map((u: any) => (
                  <div key={u.id} className="flex items-center justify-between rounded-md border p-2">
                    <div className="text-sm">
                      <div className="font-medium">{u.name}</div>
                      <div className="text-muted-foreground">{u.email}</div>
                    </div>
                    <div className="text-xs rounded-full bg-secondary px-2 py-1">{u.role}</div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-pretty">Approval Rule Configuration</CardTitle>
            <CardDescription>Define sequential approvers and conditional rules.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ApprovalConfigurator />
            <div className="flex items-center justify-end gap-2">
              <Button variant="secondary">Reset</Button>
              <Button className="animate-in fade-in slide-in-from-right-2 duration-200">Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

"use client"

import type { ReactNode } from "react"
import { MainHeader } from "@/components/main-header"
import { SidebarNav } from "@/components/sidebar-nav"

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <MainHeader />
      <div className="flex flex-1">
        <SidebarNav />
        <main className="flex-1 p-3 md:p-6">{children}</main>
      </div>
    </div>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, FileText, CheckSquare } from "lucide-react"
import { cn } from "@/lib/utils"

const nav = [
  { href: "/employee", label: "Employee", icon: FileText },
  { href: "/manager", label: "Manager", icon: CheckSquare },
  { href: "/admin", label: "Admin", icon: Users },
]

export function SidebarNav() {
  const pathname = usePathname()
  return (
    <aside className="hidden md:flex w-60 shrink-0 border-r bg-sidebar p-3">
      <nav className="flex w-full flex-col gap-1">
        <Link
          href="/"
          className={cn(
            "flex h-10 items-center gap-2 rounded-md px-3 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition",
          )}
        >
          <LayoutDashboard className="h-4 w-4 opacity-80" />
          <span className="text-pretty">Overview</span>
        </Link>
        <div className="mt-3 flex flex-col gap-1">
          {nav.map((item) => {
            const ActiveIcon = item.icon
            const active = pathname?.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-10 items-center gap-2 rounded-md px-3 text-sm transition",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <ActiveIcon className="h-4 w-4" />
                <span className="text-pretty">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}

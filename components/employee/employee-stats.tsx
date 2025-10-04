"use client"

import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, Receipt, XCircle } from "lucide-react"
import { motion } from "framer-motion"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function EmployeeStats() {
  const { data } = useSWR("/api/expenses?userId=u1", fetcher)
  const total = data?.length ?? 0
  const pending = data?.filter((e: any) => e.status === "Pending").length ?? 0
  const approved = data?.filter((e: any) => e.status === "Approved").length ?? 0
  const rejected = data?.filter((e: any) => e.status === "Rejected").length ?? 0

  const stats = [
    { label: "Total", value: total, icon: Receipt, className: "bg-secondary text-secondary-foreground" },
    { label: "Pending", value: pending, icon: Clock, className: "bg-muted text-muted-foreground" },
    { label: "Approved", value: approved, icon: CheckCircle2, className: "bg-primary text-primary-foreground" },
    { label: "Rejected", value: rejected, icon: XCircle, className: "bg-destructive text-destructive-foreground" },
  ]

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => {
        const Icon = s.icon
        return (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -2 }}
          >
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="grid gap-1">
                    <div className="text-sm text-muted-foreground">{s.label}</div>
                    <div className="text-xl font-semibold">{s.value}</div>
                  </div>
                  <Badge className={`flex items-center gap-1 ${s.className}`}>
                    <Icon className="h-3.5 w-3.5" />
                    <span className="text-xs">{s.label}</span>
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}

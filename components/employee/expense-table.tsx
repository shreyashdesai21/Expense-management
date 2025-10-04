"use client"

import { useState } from "react"
import useSWR from "swr"
import { motion, AnimatePresence } from "framer-motion"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function ExpenseTable() {
  const { data, isLoading } = useSWR("/api/expenses?userId=u1", fetcher)
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<any | null>(null)

  const onRowClick = (row: any) => {
    setSelected(row)
    setOpen(true)
  }

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.map((row: any) => (
              <TableRow key={row.id} className="cursor-pointer hover:bg-muted/50" onClick={() => onRowClick(row)}>
                <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                <TableCell>{row.category}</TableCell>
                <TableCell className="max-w-[300px] truncate">{row.description}</TableCell>
                <TableCell className="text-right">
                  {row.amount.toFixed(2)} {row.currency}
                </TableCell>
                <TableCell>
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={row.status + row.currentApproverIndex}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.95, opacity: 0 }}
                      className="inline-flex items-center gap-2"
                    >
                      <Badge
                        className={
                          row.status === "Approved"
                            ? "bg-primary text-primary-foreground"
                            : row.status === "Rejected"
                              ? "bg-destructive text-destructive-foreground"
                              : "bg-secondary text-secondary-foreground animate-pulse"
                        }
                      >
                        {row.status}
                      </Badge>
                      {row.status === "Pending" && (
                        <span className="text-xs text-muted-foreground">
                          Step {row.currentApproverIndex + 1} of {row.approvers.length}
                        </span>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="max-h-[85dvh]">
          <DrawerHeader>
            <DrawerTitle>Expense Details</DrawerTitle>
          </DrawerHeader>
          {selected && (
            <div className="grid gap-4 p-4 md:grid-cols-2">
              <div className="grid gap-2">
                <div className="text-sm text-muted-foreground">Original amount</div>
                <div className="text-lg font-semibold">
                  {selected.amount.toFixed(2)} {selected.currency}
                </div>
              </div>
              <div className="grid gap-2">
                <div className="text-sm text-muted-foreground">Company currency</div>
                <div className="text-lg font-semibold">
                  {selected.convertedAmount.toFixed(2)} {selected.companyCurrency}
                </div>
              </div>
              <div className="md:col-span-2 grid gap-2">
                <div className="text-sm text-muted-foreground">Description</div>
                <div>{selected.description}</div>
              </div>
              <div className="md:col-span-2">
                <img
                  src={selected.receiptUrl ?? "/placeholder.jpg"}
                  alt="Receipt"
                  className="w-full rounded-md border"
                />
              </div>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </>
  )
}

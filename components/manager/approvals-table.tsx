"use client"

import { useState } from "react"
import useSWR from "swr"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function ApprovalsTable({ role = "Manager" }: { role?: string }) {
  const { toast } = useToast()
  const { data, isLoading, mutate } = useSWR(`/api/approvals?role=${encodeURIComponent(role)}`, fetcher)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [comment, setComment] = useState("")
  const [targetId, setTargetId] = useState<string | null>(null)

  async function approve(id: string) {
    const res = await fetch("/api/approvals", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expenseId: id, action: "approve", actorRole: role }),
    }).then((r) => r.json())
    if (res.status === "MovedNext") {
      toast({
        title: "Approval progressed",
        description: `Sent to ${res.nextApprover}.`,
      })
    } else {
      toast({ title: "Approved", description: "Expense fully approved." })
    }
    await mutate()
  }

  function openReject(id: string) {
    setTargetId(id)
    setComment("")
    setRejectOpen(true)
  }

  async function reject() {
    if (!targetId) return
    await fetch("/api/approvals", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ expenseId: targetId, action: "reject", actorRole: role, comment }),
    })
    setRejectOpen(false)
    setTargetId(null)
    setComment("")
    await mutate()
  }

  return (
    <>
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Company Amt</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence initial={false}>
              {!isLoading &&
                data?.map((row: any) => (
                  <motion.tr
                    key={row.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    className="border-b"
                  >
                    <TableCell>{row.employeeName}</TableCell>
                    <TableCell>{new Date(row.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      {row.amount.toFixed(2)} {row.currency}
                    </TableCell>
                    <TableCell className="text-right">
                      {row.convertedAmount.toFixed(2)} {row.companyCurrency}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2 justify-end">
                        <Button onClick={() => approve(row.id)} className="transition">
                          Approve
                        </Button>
                        <Button variant="destructive" onClick={() => openReject(row.id)} className="transition">
                          Reject
                        </Button>
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
            </AnimatePresence>
          </TableBody>
        </Table>
      </div>

      <Dialog open={rejectOpen} onOpenChange={setRejectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject expense</DialogTitle>
          </DialogHeader>
          <div className="grid gap-2">
            <Textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Reason (optional)" />
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setRejectOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={reject}>
              Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

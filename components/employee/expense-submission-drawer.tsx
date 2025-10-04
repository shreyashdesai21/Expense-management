"use client"

import { useState } from "react"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { motion } from "framer-motion"

export function ExpenseSubmissionDrawer({ onSubmitted }: { onSubmitted: () => void }) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState<string>("")
  const [currency, setCurrency] = useState<string>("USD")
  const [category, setCategory] = useState<string>("Meals")
  const [description, setDescription] = useState<string>("")
  const [date, setDate] = useState<string>("")
  const [receipt, setReceipt] = useState<File | null>(null)
  const [ocrLoading, setOcrLoading] = useState(false)

  const onDropFile = (file: File) => {
    setReceipt(file)
    // simulate OCR load then autopopulate
    setOcrLoading(true)
    setTimeout(() => {
      setAmount("89.40")
      setDescription("Auto-detected: Restaurant dinner")
      setDate(new Date().toISOString().slice(0, 10))
      setOcrLoading(false)
    }, 1000)
  }

  const handleFile = (files: FileList | null) => {
    if (files && files[0]) onDropFile(files[0])
  }

  async function submit() {
    await fetch("/api/expenses", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        userId: "u1",
        employeeName: "Alice Johnson",
        description,
        category,
        amount: Number(amount),
        currency,
        date: date ? new Date(date).toISOString() : new Date().toISOString(),
        receiptUrl: "/placeholder.jpg",
      }),
    })
    setOpen(false)
    setAmount("")
    setDescription("")
    setDate("")
    setCurrency("USD")
    setCategory("Meals")
    setReceipt(null)
    onSubmitted()
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button className="animate-in fade-in slide-in-from-right-2">Submit New Expense</Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[90dvh]">
        <DrawerHeader>
          <DrawerTitle>New Expense</DrawerTitle>
        </DrawerHeader>
        <div className="grid gap-4 p-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label>Amount</Label>
            <div className="flex items-center gap-2">
              <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" />
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="w-28">
                  <SelectValue placeholder="Currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <span className="text-xs text-muted-foreground">You can submit in different currency</span>
          </div>
          <div className="grid gap-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Meals">Meals</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
                <SelectItem value="Lodging">Lodging</SelectItem>
                <SelectItem value="Supplies">Supplies</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-2 grid gap-2">
            <Label>Description</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the expense..."
            />
          </div>
          <div className="grid gap-2">
            <Label>Date</Label>
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="grid gap-2 md:col-span-2">
            <Label>Receipt Upload</Label>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                const f = e.dataTransfer.files?.[0]
                if (f) onDropFile(f)
              }}
              className="flex h-32 items-center justify-center rounded-md border border-dashed"
            >
              <div className="text-center text-sm">
                Drag and drop receipt here
                <div className="py-2">or</div>
                <Input type="file" accept="image/*,application/pdf" onChange={(e) => handleFile(e.target.files)} />
              </div>
            </div>

            {ocrLoading ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-muted-foreground">
                Performing OCR...
              </motion.div>
            ) : receipt ? (
              <div className="text-sm text-muted-foreground">Attached: {receipt.name}</div>
            ) : null}
          </div>
        </div>
        <div className="flex justify-end gap-2 p-4">
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={submit}>Submit</Button>
        </div>
      </DrawerContent>
    </Drawer>
  )
}

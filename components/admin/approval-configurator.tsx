"use client"

import { useEffect, useState } from "react"
import useSWR from "swr"
import { DndContext, closestCenter } from "@dnd-kit/core"
import { arrayMove, SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

function SortableItem({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })
  const style: any = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center justify-between rounded-md border bg-card px-3 py-2"
    >
      <div className="text-sm">{id}</div>
      <Badge variant="secondary" className="text-xs">
        Drag
      </Badge>
    </div>
  )
}

export function ApprovalConfigurator() {
  const { data: flow, mutate: mutateFlow } = useSWR("/api/approval-flow", fetcher)
  const { data: rules, mutate: mutateRules } = useSWR("/api/rules", fetcher)

  const [sequence, setSequence] = useState<string[]>([])
  const [percentage, setPercentage] = useState<number>(60)
  const [specific, setSpecific] = useState<string | undefined>("Director")
  const [hybrid, setHybrid] = useState<boolean>(false)

  useEffect(() => {
    if (flow?.sequence) setSequence(flow.sequence)
  }, [flow])

  useEffect(() => {
    if (rules) {
      setPercentage(rules.percentageRequired ?? 60)
      setSpecific(rules.specificApprover ?? undefined)
      setHybrid(Boolean(rules.hybrid))
    }
  }, [rules])

  async function saveFlow(newOrder: string[]) {
    setSequence(newOrder)
    await fetch("/api/approval-flow", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sequence: newOrder }),
    })
    mutateFlow()
  }

  async function saveRules() {
    await fetch("/api/rules", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        percentageRequired: percentage,
        specificApprover: specific ?? null,
        hybrid,
      }),
    })
    mutateRules()
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <Label>Sequential approvers</Label>
        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={(event) => {
            const { active, over } = event
            if (!over || active.id === over.id) return
            const oldIndex = sequence.indexOf(String(active.id))
            const newIndex = sequence.indexOf(String(over.id))
            const newOrder = arrayMove(sequence, oldIndex, newIndex)
            void saveFlow(newOrder)
          }}
        >
          <SortableContext items={sequence} strategy={verticalListSortingStrategy}>
            <div className="grid gap-2">
              {sequence.map((role) => (
                <SortableItem id={role} key={role} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <Card>
        <CardContent className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label>Percentage Rule</Label>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                value={percentage}
                onChange={(e) => setPercentage(Number(e.target.value))}
                min={0}
                max={100}
                className="w-24"
              />
              <span className="text-sm text-muted-foreground">{"e.g., If 60% of approvers approve"}</span>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Specific approver rule</Label>
            <Select value={specific} onValueChange={(v) => setSpecific(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select approver" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Manager">Manager</SelectItem>
                <SelectItem value="Finance">Finance</SelectItem>
                <SelectItem value="Director">Director</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="grid">
              <Label>Hybrid rule</Label>
              <span className="text-xs text-muted-foreground">Combine both rules</span>
            </div>
            <Switch checked={hybrid} onCheckedChange={setHybrid} />
          </div>

          <div className="flex justify-end">
            <Button onClick={saveRules}>Save Rules</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

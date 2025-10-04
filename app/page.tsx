"use client"

import Link from "next/link"
import { Card, CardHeader, CardDescription, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto grid gap-6">
      {/* Animated app name hero */}
      <section className="text-center pt-4 md:pt-10">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-balance text-4xl md:text-6xl font-bold tracking-tight text-foreground"
        >
          Acme Expenses
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="mt-2 text-sm md:text-base text-muted-foreground"
        >
          The fast, friendly way to manage company spend.
        </motion.p>
        <motion.div
          initial={{ width: "2rem", opacity: 0 }}
          animate={{ width: ["2rem", "8rem", "2rem"], opacity: 1 }}
          transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="mx-auto mt-3 h-1 rounded-full bg-primary"
          aria-hidden="true"
        />
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-pretty">Employee</CardTitle>
              <CardDescription>Submit and track expenses.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/employee">Open Employee</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-pretty">Manager</CardTitle>
              <CardDescription>Approve or reject pending expenses.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/manager">Open Manager</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-pretty">Admin</CardTitle>
              <CardDescription>Users and approval flow configuration.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/admin">Open Admin</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}

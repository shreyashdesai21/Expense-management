"use client"

import { Bell, ChevronDown } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function MainHeader() {
  return (
    <header className="flex h-14 items-center justify-between border-b bg-card px-3 md:px-4">
      <div className="flex items-center gap-2">
        <Image src="/placeholder-logo.svg" alt="App Logo" width={24} height={24} />
        <span className="font-semibold text-sm md:text-base text-pretty">Acme Expenses</span>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 inline-flex h-2 w-2 rounded-full bg-primary" />
        </motion.button>
        <ThemeToggle />
        <Button variant="secondary" className="h-9 gap-2">
          <Image src="/placeholder-user.jpg" width={20} height={20} alt="User avatar" className="rounded-full" />
          <span className="hidden md:inline text-sm">Demo User</span>
          <ChevronDown className="h-4 w-4 opacity-70" />
        </Button>
      </div>
    </header>
  )
}

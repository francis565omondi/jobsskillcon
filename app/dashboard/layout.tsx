"use client"

import { DashboardNavbar } from "@/components/dashboard-navbar"
import { Footer } from "@/components/footer"
import { useState, useEffect } from "react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [userRole, setUserRole] = useState<'seeker' | 'employer' | 'admin'>('seeker')

  useEffect(() => {
    const session = localStorage.getItem("skillconnect_session")
    if (session) {
      const sessionData = JSON.parse(session)
      setUserRole(sessionData.role || 'seeker')
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <DashboardNavbar />
      <main className="pt-16 flex-1">
        {children}
      </main>
    </div>
  )
} 
"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

/** Old links to /profile arrive in Settings (2026-12-06: the profile itself opens from the account menu). */
export function UserProfilePage() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/settings")
  }, [router])
  return <div aria-busy="true" className="min-h-96" />
}

"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

/** The profile is edited in Settings → Account; old links to /profile arrive there. */
export function UserProfilePage() {
  const router = useRouter()
  useEffect(() => {
    router.replace("/settings?section=account")
  }, [router])
  return <div aria-busy="true" className="min-h-96" />
}

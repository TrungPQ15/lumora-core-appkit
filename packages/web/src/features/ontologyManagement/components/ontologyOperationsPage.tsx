"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { RefreshCw } from "lucide-react"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

export type OntologyOperationsArea = "objects" | "actions" | "automations"

export type OntologyOperationsView = Readonly<{
  pack?: string | null
  objectType?: string | null
  objectKey?: string | null
}>

/**
 * Phase 23 (owner feedback, 2026-11-25): objects, actions and automations are tabs of one ontology's page now. The old
 * addresses (/ontology/objects, /actions, /automations, and agent citations made before) forward there.
 */
export function OntologyOperationsPage({
  area,
  view,
}: Readonly<{ area: OntologyOperationsArea; view?: OntologyOperationsView }>) {
  const { t } = useLocale()
  const router = useRouter()
  useEffect(() => {
    if (!view?.pack) {
      router.replace("/ontology")
      return
    }
    const query = new URLSearchParams({
      tab: area === "objects" ? "data" : area,
    })
    if (view.objectType) query.set("objectType", view.objectType)
    if (view.objectKey) query.set("key", view.objectKey)
    router.replace(
      `/ontology/packs/${encodeURIComponent(view.pack)}?${query.toString()}`
    )
  }, [area, router, view?.objectKey, view?.objectType, view?.pack])
  return (
    <div
      className="flex items-center gap-2 text-sm text-muted-foreground"
      role="status"
    >
      <RefreshCw aria-hidden="true" className="size-4 animate-spin" />
      {t("ontology.loading")}
    </div>
  )
}

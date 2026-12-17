"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCurrentProfileQuery } from "@trungpq15/lumora-core-web/features/auth/api/authApi"
import { startAuthSession } from "@trungpq15/lumora-core-web/features/auth/model/authSession"
import { isMaintenanceError } from "@trungpq15/lumora-core-web/shared/api/maintenance"
import { DocumentTitle } from "@trungpq15/lumora-core-web/shared/components/documentTitle"
import { SplashScreen } from "@trungpq15/lumora-core-web/shared/components/splashScreen"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

/** The front door's splash on its own: the fallback of the Suspense boundary a product puts around <StartPage>. */
export function StartSplash() {
  const { t } = useLocale()
  return (
    <>
      <DocumentTitle site={t("brand.name")} />
      <SplashScreen label={t("common.loading")} />
    </>
  )
}

/**
 * The app's front door ("/"): a splash while it asks who is signed in, then the workspace for a signed-in person and
 * the sign-in page for anyone else. An API under maintenance opens the maintenance page instead (the API transport).
 * Its store reads random values while rendering, so a Next.js product mounts it, with its StoreProvider, inside
 * <Suspense fallback={<StartSplash />}>; without the boundary the production build fails on the page.
 */
export function StartPage({
  signedInPath = "/dashboard",
}: Readonly<{ signedInPath?: string }>) {
  const router = useRouter()
  const profile = useCurrentProfileQuery(undefined, {
    refetchOnMountOrArgChange: true,
  })

  useEffect(() => {
    if (profile.data) {
      startAuthSession(profile.data)
      router.replace(signedInPath)
    } else if (profile.isError && !isMaintenanceError(profile.error)) {
      router.replace("/login")
    }
  }, [profile.data, profile.error, profile.isError, router, signedInPath])

  return <StartSplash />
}

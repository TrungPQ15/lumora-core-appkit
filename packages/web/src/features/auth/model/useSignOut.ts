"use client"

import { useLogoutMutation } from "@trungpq15/lumora-core-web/features/auth/api/authApi"
import { endAuthSession } from "@trungpq15/lumora-core-web/features/auth/model/authSession"
import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { useAppDispatch } from "@trungpq15/lumora-core-web/shared/store/hooks"

/**
 * Signs the person out and leaves the workspace. The cached profile is dropped before leaving: kept, it would start
 * the session again (the shell and the sign-in page both resume a session from it) and send the person back in.
 */
export function useSignOut() {
  const dispatch = useAppDispatch()
  const [logout, state] = useLogoutMutation()

  async function signOut() {
    let revokeFailed = false
    try {
      await logout().unwrap()
    } catch {
      revokeFailed = true
    }
    dispatch(baseApi.util.resetApiState())
    endAuthSession()
    // A full load, so nothing of the old session (page state, open sockets, cached queries) survives.
    window.location.replace(revokeFailed ? "/login?logout=failed" : "/login")
  }

  return { signOut, isSigningOut: state.isLoading } as const
}

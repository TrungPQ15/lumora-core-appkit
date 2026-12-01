"use client"

import { createToastManager } from "@trungpq15/lumora-ui"

/** The single queue every Core flash message goes through; `AppToaster` renders it. */
export const appToastManager = createToastManager()

"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Menu, X } from "lucide-react"
import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@trungpq15/lumora-core-web/components/controls"

export function WorkspaceMobileNavigation({
  label,
  openLabel,
  closeLabel,
  children,
}: {
  label: string
  openLabel: string
  closeLabel: string
  children: (close: () => void) => ReactNode
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)")
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }
    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        render={
          <Button
            aria-label={openLabel}
            className="workspace-shell-mobile-trigger md:hidden"
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        aria-describedby={undefined}
        className="workspace-shell-mobile-menu gap-0 bg-sidebar text-sidebar-foreground data-[side=left]:w-[min(280px,calc(100vw-2rem))]"
        showCloseButton={false}
        side="left"
      >
        <SheetTitle className="sr-only">{label}</SheetTitle>
        <div className="flex justify-end px-3 pt-3">
          <SheetClose
            render={
              <Button
                aria-label={closeLabel}
                className="text-sidebar-foreground hover:bg-sidebar-accent"
                size="icon-sm"
                variant="ghost"
              />
            }
          >
            <X aria-hidden="true" />
          </SheetClose>
        </div>
        {children(() => setOpen(false))}
      </SheetContent>
    </Sheet>
  )
}

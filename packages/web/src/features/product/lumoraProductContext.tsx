"use client"

import { createContext, useContext, type ReactNode } from "react"
import {
  coreOnlyProduct,
  type LumoraProduct,
} from "@trungpq15/lumora-core-web/features/product/lumoraProduct"
import { ProductMessagesProvider } from "@trungpq15/lumora-core-web/shared/i18n/productMessages"

const LumoraProductContext = createContext<LumoraProduct>(coreOnlyProduct)

/** Makes the product's additions (menu, dashboard, settings, users, messages) available to Core. */
export function LumoraProductProvider({
  product,
  children,
}: Readonly<{ product: LumoraProduct; children: ReactNode }>) {
  return (
    <LumoraProductContext.Provider value={product}>
      <ProductMessagesProvider messages={product.messages ?? {}}>
        {children}
      </ProductMessagesProvider>
    </LumoraProductContext.Provider>
  )
}

/** The current product; Core alone when no provider is mounted (for example in isolated tests). */
export function useLumoraProduct(): LumoraProduct {
  return useContext(LumoraProductContext)
}

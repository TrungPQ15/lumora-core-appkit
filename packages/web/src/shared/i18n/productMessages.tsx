"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

/**
 * The message keys a product adds to the Core catalog. A product augments this interface with its
 * own keys, so `t()` type-checks them:
 *
 *   declare module "@trungpq15/lumora-core-web/shared/i18n/productMessages" {
 *     interface ProductMessages extends Record<LanguageMessageKey, string> {}
 *   }
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ProductMessages {}

export type ProductMessageKey = Extract<keyof ProductMessages, string>

/** Product messages per locale, merged over the Core catalog. */
export type ProductMessageCatalog = Readonly<
  Partial<Record<Locale, Readonly<Record<string, string>>>>
>

const ProductMessagesContext = createContext<ProductMessageCatalog>({})

export function ProductMessagesProvider({
  messages,
  children,
}: Readonly<{ messages: ProductMessageCatalog; children: ReactNode }>) {
  return (
    <ProductMessagesContext.Provider value={messages}>
      {children}
    </ProductMessagesContext.Provider>
  )
}

export function useProductMessages(): ProductMessageCatalog {
  return useContext(ProductMessagesContext)
}

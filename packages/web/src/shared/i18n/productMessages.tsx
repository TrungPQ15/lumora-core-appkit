"use client"

import { createContext, useContext, type ReactNode } from "react"
import {
  registerProductMessages,
  type ProductMessageCatalog,
} from "@trungpq15/lumora-core-web/shared/i18n/productCatalog"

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

export type { ProductMessageCatalog }

const ProductMessagesContext = createContext<ProductMessageCatalog>({})

export function ProductMessagesProvider({
  messages,
  children,
}: Readonly<{ messages: ProductMessageCatalog; children: ReactNode }>) {
  // The catalog is fixed for the app's lifetime; registering it again on render changes nothing.
  registerProductMessages(messages)
  return (
    <ProductMessagesContext.Provider value={messages}>
      {children}
    </ProductMessagesContext.Provider>
  )
}

export function useProductMessages(): ProductMessageCatalog {
  return useContext(ProductMessagesContext)
}

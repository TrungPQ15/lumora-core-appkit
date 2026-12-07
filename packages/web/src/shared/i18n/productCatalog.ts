import type { Locale } from "@trungpq15/lumora-core-web/shared/i18n"

/** Product messages per locale, merged over the Core catalog. */
export type ProductMessageCatalog = Readonly<
  Partial<Record<Locale, Readonly<Record<string, string>>>>
>

let registered: ProductMessageCatalog = {}

/** Called by `ProductMessagesProvider`, so code outside React (API error wording) also sees the product's keys. */
export function registerProductMessages(messages: ProductMessageCatalog) {
  registered = messages
}

export function registeredProductMessages(): ProductMessageCatalog {
  return registered
}

import type { ExternalProvider } from "@trungpq15/lumora-core-web/features/auth/model/authContracts"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"

export const externalProviderLabelKeys: Readonly<
  Record<ExternalProvider, MessageKey>
> = {
  google: "auth.google",
  facebook: "auth.facebook",
  microsoft: "auth.microsoft",
}

/** The provider's own logo (as its sign-in guidelines show it), next to the provider name. Decorative. */
export function ExternalProviderMark({
  provider,
  className = "size-[18px]",
}: Readonly<{ provider: ExternalProvider; className?: string }>) {
  const common = {
    "aria-hidden": true,
    className: `shrink-0 ${className}`,
    focusable: false,
  } as const
  switch (provider) {
    case "google":
      return (
        <svg {...common} viewBox="0 0 48 48">
          <path
            d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
            fill="#FFC107"
          />
          <path
            d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
            fill="#FF3D00"
          />
          <path
            d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
            fill="#4CAF50"
          />
          <path
            d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
            fill="#1976D2"
          />
        </svg>
      )
    case "facebook":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="12" fill="#1877F2" />
          <path
            d="M16.7 15.5l.5-3.5h-3.3V9.8c0-1 .5-1.9 2-1.9h1.5v-3s-1.4-.2-2.7-.2c-2.8 0-4.6 1.7-4.6 4.7V12H7v3.5h3.1V24c.6.1 1.3.1 1.9.1s1.3 0 1.9-.1v-8.5h2.8z"
            fill="#fff"
          />
        </svg>
      )
    case "microsoft":
      return (
        <svg {...common} viewBox="0 0 21 21">
          <rect fill="#F25022" height="10" width="10" x="0" y="0" />
          <rect fill="#7FBA00" height="10" width="10" x="11" y="0" />
          <rect fill="#00A4EF" height="10" width="10" x="0" y="11" />
          <rect fill="#FFB900" height="10" width="10" x="11" y="11" />
        </svg>
      )
  }
}

import type { ComponentType } from "react"
import type { LucideIcon } from "lucide-react"
import type { Permission } from "@trungpq15/lumora-core-web/features/accessControl/model/permissionHelpers"
import type { DashboardContributions } from "@trungpq15/lumora-core-web/features/dashboard/model/dashboardContributions"
import type { MessageKey } from "@trungpq15/lumora-core-web/shared/i18n"
import type { ProductMessageCatalog } from "@trungpq15/lumora-core-web/shared/i18n/productMessages"

/** Everyday pages, or the pages under the menu's "Administration" heading. */
export type ProductNavSection = "workspace" | "management"

/**
 * A menu entry. Core entries use orders 10, 20, 30… per section; a product places its entries between them (for
 * example 35 lands between the third and fourth Core entry). An administrator can group entries for the tenant in
 * Settings > Menu.
 */
export type ProductNavItem = Readonly<{
  href: string
  label: MessageKey
  icon: LucideIcon
  section: ProductNavSection
  order: number
  /** Any one of them opens the entry. */
  requiredPermissions?: readonly Permission[]
}>

/** A panel of Settings, shown when the user has any of the permissions. */
export type ProductSettingsSection = Readonly<{
  id: string
  order: number
  requiredPermissions: readonly Permission[]
  Section: ComponentType
  /** The Settings area it belongs to (a product area's id, or Core's "agents"); without one it goes to "General". */
  area?: string
}>

/** An entry of the Workspace group of the Settings menu that holds the product's panels (for example Learning). */
export type ProductSettingsArea = Readonly<{
  id: string
  label: MessageKey
  description: MessageKey
  icon: LucideIcon
  /** Core's Agents area is 10; General comes last. */
  order: number
}>

/** The query string of the Users page, read and written by a product view. */
export type UsersViewQuery = Readonly<{
  params: URLSearchParams
  /** Replaces the view's own query parameters (the `view` parameter is kept). */
  replace: (next: Readonly<Record<string, string>>) => void
}>

/** An extra tab of the Users page (for example the learners of Lumora Language). */
export type UserManagementView = Readonly<{
  id: string
  label: MessageKey
  icon: LucideIcon
  order: number
  requiredPermissions: readonly Permission[]
  Panel: ComponentType<UsersViewQuery>
}>

/** An action shown on each account row of the Users page; render `null` to hide it. */
export type UserRowAction = Readonly<{
  id: string
  Action: ComponentType<
    Readonly<{ userId: string; name: string; isActive: boolean }>
  >
}>

/**
 * One line of the Free / Premium comparison on the Billing page. `true` is included, `false` is not, and a message
 * key states a limit (for example "1 preview lesson"). List only what the API enforces.
 */
export type BillingPlanFeature = Readonly<{
  id: string
  label: MessageKey
  free: boolean | MessageKey
  premium: boolean | MessageKey
}>

/**
 * What a product adds to Lumora Core. The product's app passes it to `LumoraProductProvider`;
 * Core never imports product code.
 */
export type LumoraProduct = Readonly<{
  id: string
  /** The product's name, for example as the heading of its group in Settings. */
  name?: MessageKey
  /** Where the logo and the breadcrumb lead. */
  homeHref: string
  navigation?: readonly ProductNavItem[]
  dashboard?: DashboardContributions
  settingsSections?: readonly ProductSettingsSection[]
  settingsAreas?: readonly ProductSettingsArea[]
  userManagement?: Readonly<{
    views?: readonly UserManagementView[]
    rowActions?: readonly UserRowAction[]
  }>
  /** The product's lines of the Free / Premium comparison, shown after Core's own (agent chat, Help Center). */
  billingFeatures?: readonly BillingPlanFeature[]
  /** Messages merged over the Core catalog; declare their keys by augmenting `ProductMessages`. */
  messages?: ProductMessageCatalog
  /**
   * Agent function keys (from the API's product functions) whose labels the product supplies as
   * `settings.agentMapping.function.<key>`, `functionHint.<key>` and `unassignedHint.<key>`.
   */
  agentFunctions?: readonly string[]
}>

/** Declares a product with type checking; returns it unchanged. */
export function defineLumoraProduct(product: LumoraProduct): LumoraProduct {
  return product
}

/** The product used when none is provided (Core alone). */
export const coreOnlyProduct: LumoraProduct = {
  id: "core",
  homeHref: "/dashboard",
}

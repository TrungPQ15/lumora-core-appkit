export type DashboardTone =
  "primary" | "success" | "info" | "warning" | "destructive" | "neutral"

/** Semantic-token surfaces for icon chips; never hard-code brand colors in dashboard widgets. */
export const dashboardToneChip: Readonly<Record<DashboardTone, string>> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  info: "bg-info/10 text-info",
  warning: "bg-warning/15 text-warning-foreground",
  destructive: "bg-destructive/10 text-destructive",
  neutral: "bg-muted text-muted-foreground",
}

export const dashboardToneText: Readonly<Record<DashboardTone, string>> = {
  primary: "text-primary",
  success: "text-success",
  info: "text-info",
  warning: "text-warning-foreground",
  destructive: "text-destructive",
  neutral: "text-muted-foreground",
}

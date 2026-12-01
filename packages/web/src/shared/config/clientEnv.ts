import { z } from "zod"

export enum AppEnvironment {
  Develop = "develop",
  Test = "test",
  Staging = "staging",
  Production = "production",
}

const appEnvironmentSchema = z.enum(AppEnvironment)
const appEnvironmentInputSchema = z.preprocess(
  (value) => (value === "development" ? AppEnvironment.Develop : value),
  appEnvironmentSchema
)

const clientEnvironmentSchema = z.object({
  appEnv: appEnvironmentSchema,
  apiBaseUrl: z
    .string()
    .trim()
    .min(1)
    .refine((value) => value.startsWith("/") || URL.canParse(value), {
      message: "Expected a relative path or absolute URL",
    }),
  /** Parent domain for cookies shared with the other Lumora sites, for example ".example.com"; empty on one host. */
  sharedCookieDomain: z
    .string()
    .trim()
    .regex(/^\.?[a-z0-9-]+(\.[a-z0-9-]+)+$/i, "Expected a domain name")
    .optional()
    .or(z.literal("").transform(() => undefined)),
})

export const clientEnv = clientEnvironmentSchema.parse({
  appEnv: appEnvironmentInputSchema.parse(
    process.env.NEXT_PUBLIC_APP_ENV ??
      (process.env.NODE_ENV === "production"
        ? AppEnvironment.Production
        : process.env.NODE_ENV === "test"
          ? AppEnvironment.Test
          : AppEnvironment.Develop)
  ),
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  sharedCookieDomain: process.env.NEXT_PUBLIC_SHARED_COOKIE_DOMAIN,
})

export type AppEnvironmentValue = z.infer<typeof appEnvironmentSchema>

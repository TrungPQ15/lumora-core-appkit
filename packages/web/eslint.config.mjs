import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

// UI primitives come only through the controls facade.
const uiControlsPattern = {
  group: [
    "@trungpq15/lumora-core-web/components/ui",
    "@trungpq15/lumora-core-web/components/ui/**",
    "@trungpq15/lumora-core-web/shared/ui",
    "@trungpq15/lumora-core-web/shared/ui/**",
    "@trungpq15/lumora-ui",
    "@base-ui/react",
    "@base-ui/react/**",
  ],
  message:
    "Import UI controls from @trungpq15/lumora-core-web/components/controls. Add or adapt primitives only in src/components/ui and keep the public API in the facade.",
}

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // A package has no pages directory; links are checked in the product apps.
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
  {
    files: ["src/features/**/*.{ts,tsx}", "src/shared/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [uiControlsPattern] }],
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='button']",
          message:
            "Use Button from @trungpq15/lumora-core-web/components/controls instead of a native button element.",
        },
        {
          selector: "JSXOpeningElement[name.name='input']",
          message:
            "Use Input or InputGroup from @trungpq15/lumora-core-web/components/controls instead of a native input element.",
        },
        {
          selector: "JSXOpeningElement[name.name='select']",
          message:
            "Use Select or NativeSelect from @trungpq15/lumora-core-web/components/controls instead of a native select element.",
        },
        {
          selector: "JSXOpeningElement[name.name='textarea']",
          message:
            "Use Textarea from @trungpq15/lumora-core-web/components/controls instead of a native textarea element.",
        },
      ],
    },
  },
  globalIgnores(["dist/**", "scripts/**", "tests/**", "next-env.d.ts"]),
])

export default eslintConfig

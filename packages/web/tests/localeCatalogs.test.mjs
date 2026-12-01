import assert from "node:assert/strict"
import { test } from "node:test"
import { createSourceLoader } from "./support/sourceModules.mjs"

const loader = createSourceLoader()
const i18n = await loader.importSource("src/shared/i18n/index.ts")
const locales = ["en", "vi", "ja", "zh", "ko"]
const placeholders = (text) =>
  [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()

test("every interface language, including Korean, is registered and named in its own language", () => {
  assert.deepEqual(Object.keys(i18n.messages).sort(), [...locales].sort())
  assert.equal(i18n.localeNames.ko, "한국어")
  for (const locale of locales) assert.ok(i18n.localeNames[locale])
})

test("every catalog has every English key with non-empty text and the same placeholders", () => {
  const { en } = i18n.messages
  for (const locale of locales) {
    const catalog = i18n.messages[locale]
    assert.deepEqual(
      Object.keys(catalog).sort(),
      Object.keys(en).sort(),
      `${locale} keys differ`
    )
    for (const key of Object.keys(en)) {
      assert.ok(
        typeof catalog[key] === "string" && catalog[key].trim(),
        `${locale} ${key} is empty`
      )
      assert.deepEqual(
        placeholders(catalog[key]),
        placeholders(en[key]),
        `${locale} ${key} placeholders differ`
      )
    }
  }
})

test("the Korean catalog is written in Korean", () => {
  const hangul = Object.values(i18n.messages.ko).filter((text) =>
    /[\uac00-\ud7a3]/u.test(text)
  ).length
  assert.ok(
    hangul / Object.keys(i18n.messages.ko).length > 0.9,
    `only ${hangul} Korean messages`
  )
})

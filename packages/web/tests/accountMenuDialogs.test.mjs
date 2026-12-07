import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"

const read = (path) =>
  readFile(new URL(`../src/${path}`, import.meta.url), "utf8")
const menu = await read(
  "features/workspaceShell/components/workspaceUserMenu.tsx"
)
const settings = await read("features/settings/components/settingsPage.tsx")

test("the account menu opens the profile and password dialogs", () => {
  assert.match(menu, /dialog: "profile",\s*label: "settings\.account\.details"/)
  assert.match(
    menu,
    /dialog: "password",\s*label: "profile\.passwordTitle",[\s\S]*?PermissionCode\.SettingsUpdate/
  )
  assert.match(menu, /<ProfileDialog[\s\S]*?open=\{dialog === "profile"\}/)
  assert.match(menu, /<PasswordDialog[\s\S]*?open=\{dialog === "password"\}/)
  assert.doesNotMatch(menu, /section=account/)
})

test("Settings has no Account area; old links land on the first area", () => {
  assert.doesNotMatch(settings, /id: "account"/)
  assert.doesNotMatch(settings, /AccountSettings/)
  assert.match(settings, /: \(areas\[0\]\?\.id \?\? ""\)/)
})

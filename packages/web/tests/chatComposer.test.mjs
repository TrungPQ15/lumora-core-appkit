import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { test } from "node:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { TooltipProvider } from "@trungpq15/lumora-ui"
import ts from "typescript"

const inlineModule = (source) =>
  `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
const api = inlineModule(`
  export const useCreateChatAttachmentMutation = () => { throw new Error("Unexpected API access"); };
  export const useDeleteChatAttachmentMutation = useCreateChatAttachmentMutation;
  export const useDownloadChatAttachmentMutation = useCreateChatAttachmentMutation;
  export const useVerifyChatAttachmentMutation = useCreateChatAttachmentMutation;
  export const useListChatAttachmentTablesMutation = useCreateChatAttachmentMutation;
  export const useDownloadChatAttachmentTableMutation = useCreateChatAttachmentMutation;
  export const usePreviewChatAttachmentTextMutation = useCreateChatAttachmentMutation;
`)
const locale = inlineModule(
  "export const useLocale = () => ({ t: key => key });"
)
const image = inlineModule(
  `import Image from "${import.meta.resolve("next/image.js")}"; export default Image.default ?? Image;`
)
const source = await readFile(
  new URL(
    "../src/features/agentChat/components/chatAttachments.tsx",
    import.meta.url
  ),
  "utf8"
)
const compiled = ts
  .transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX },
  })
  .outputText.replace(/from "([^"]+)"/g, (_match, specifier) => {
    const resolved =
      specifier === "next/image"
        ? image
        : specifier === "@trungpq15/lumora-core-web/components/controls"
          ? import.meta.resolve("@trungpq15/lumora-ui")
          : specifier.endsWith("/agentChatApi")
            ? api
            : specifier.endsWith("/useLocale")
              ? locale
              : specifier.endsWith("/useChatAttachmentPreview")
                ? inlineModule(
                    "export const useChatAttachmentPreview = () => { throw new Error('Unexpected download'); }; export const saveChatFile = () => { throw new Error('Unexpected download'); };"
                  )
                : specifier.endsWith("/chatAttachmentUpload")
                  ? new URL(
                      "../src/features/agentChat/model/chatAttachmentUpload.ts",
                      import.meta.url
                    ).href
                  : specifier.endsWith("/apiError")
                    ? inlineModule(
                        "export const getApiErrorMessage = (_error, fallback) => fallback;"
                      )
                    : specifier.endsWith("/chatImage")
                      ? inlineModule(
                          "export const ChatImage = () => null; export const ChatImageLightbox = () => null;"
                        )
                      : specifier.endsWith("/generatedFileLinks")
                        ? new URL(
                            "../src/features/agentChat/model/generatedFileLinks.ts",
                            import.meta.url
                          ).href
                        : import.meta.resolve(specifier)
    return `from "${resolved}"`
  })
const { ChatAttachmentComposer, ChatAttachmentPicker } = await import(
  inlineModule(compiled)
)
const render = (component, props) =>
  renderToStaticMarkup(
    createElement(TooltipProvider, null, createElement(component, props))
  )
const attachment = {
  id: "file-1",
  fileName: "notes.txt",
  contentType: "text/plain",
  sizeBytes: 2048,
}
const props = {
  attachments: [],
  progress: null,
  disabled: false,
  onRemove() {},
}

test("empty composer has no permanent file input, limits or upload instruction row", () => {
  assert.equal(render(ChatAttachmentComposer, props), "")
})

test("attachment chips retain filename, size, preview and explicit non-submit removal", () => {
  const html = render(ChatAttachmentComposer, {
    ...props,
    attachments: [
      attachment,
      {
        ...attachment,
        id: "image-2",
        fileName: "photo.jpg",
        previewUrl: "blob:synthetic-preview",
      },
    ],
  })
  assert.match(html, /notes.txt/)
  assert.match(html, /2 KB/)
  assert.match(html, /alt="photo.jpg"/)
  assert.match(html, /aria-label="chat.removeAttachment: notes.txt"/)
  assert.equal((html.match(/type="button"/g) ?? []).length, 2)
  assert.doesNotMatch(html, /type="submit"|type="file"/)
})

test("busy chips cannot be removed and upload progress is announced", () => {
  const html = render(ChatAttachmentComposer, {
    ...props,
    attachments: [attachment],
    progress: 43,
  })
  assert.match(html, /role="status"/)
  assert.match(html, /43%/)
  assert.match(html, /aria-label="chat.uploading"/)
  assert.match(html, /<button[^>]*disabled/)
})

test("file picker hides the native input and exposes a labelled non-submit action", () => {
  const html = render(ChatAttachmentPicker, {
    id: "files",
    disabled: true,
    onAdd() {},
  })
  assert.match(html, /<input[^>]*type="file"[^>]*class="[^"]*\bhidden\b/)
  assert.match(
    html,
    /accept=".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.pptx,.xlsx,.csv,.md,.txt,.html,.json,.xml,.css,.js,.ts"/
  )
  assert.match(html, /<button[^>]*type="button"/)
  assert.match(html, /aria-label="chat.attach"/)
  assert.match(html, /<button[^>]*disabled/)
  assert.doesNotMatch(html, /type="submit"/)
})

test("compact popup file picker preserves accessibility without a permanent text label", () => {
  const html = render(ChatAttachmentPicker, {
    id: "popup-files",
    disabled: false,
    compact: true,
    onAdd() {},
  })
  assert.match(html, /aria-label="chat.attach"/)
  assert.match(html, /type="file"/)
  assert.doesNotMatch(html, /<span>chat.attach<\/span>/)
})

const composerSource = await readFile(
  new URL(
    "../src/features/agentChat/components/chatComposer.tsx",
    import.meta.url
  ),
  "utf8"
)
const composerModule = await import(
  inlineModule(
    ts
      .transpileModule(composerSource, {
        compilerOptions: {
          module: ts.ModuleKind.ESNext,
          jsx: ts.JsxEmit.ReactJSX,
        },
      })
      .outputText.replace(
        /from "([^"]+)"/g,
        (_match, specifier) =>
          `from "${
            specifier === "@trungpq15/lumora-core-web/components/controls"
              ? import.meta.resolve("@trungpq15/lumora-ui")
              : specifier.endsWith("/useLocale")
                ? locale
                : import.meta.resolve(specifier)
          }"`
      )
  )
)
const composerHtml = (variant, overlay) => {
  const {
    ChatComposer,
    ChatComposerActions,
    ChatComposerDisclaimer,
    ChatComposerFooter,
    ChatComposerForm,
    ChatComposerInput,
    ChatComposerSend,
    ChatComposerTools,
  } = composerModule
  return renderToStaticMarkup(
    createElement(
      ChatComposer,
      { variant },
      createElement(
        ChatComposerForm,
        { label: "composer", onSubmit() {}, overlay },
        createElement(ChatComposerInput, {
          "aria-label": "message",
          onChange() {},
          value: "Hi",
        }),
        createElement(
          ChatComposerFooter,
          null,
          createElement(ChatComposerTools, null, "tools"),
          createElement(
            ChatComposerActions,
            null,
            "voice",
            createElement(ChatComposerSend, { disabled: false, testId: "send" })
          )
        )
      ),
      createElement(ChatComposerDisclaimer)
    )
  )
}

test("shared composer: one framed form, voice sits before Send, and the disclaimer replaces the keyboard hint", () => {
  const html = composerHtml("page", null)
  assert.match(html, /<form aria-label="composer"/)
  assert.match(
    html,
    /<textarea[^>]*aria-label="message"[^>]*maxLength="10000"|<textarea[^>]*maxLength="10000"[^>]*aria-label="message"/
  )
  assert.match(html, /tools.*voice.*data-testid="send"/s)
  assert.match(
    html,
    /aria-label="chat.send"[^>]*type="submit"|type="submit"[^>]*aria-label="chat.send"/
  )
  assert.match(
    html,
    /data-testid="chat-composer-disclaimer"[^>]*>chat.composerDisclaimer</
  )
  assert.doesNotMatch(html, /chat-composer-overlay|inert/)
  assert.doesNotMatch(html, /Shift|composerHint/)
})

test("shared composer: an overlay covers the input in place and makes it inert", () => {
  const html = composerHtml(
    "compact",
    createElement("div", null, "voice-panel")
  )
  assert.match(html, /<div class="space-y-2" inert="">.*<textarea/s)
  assert.match(html, /data-testid="chat-composer-overlay"[^>]*>.*voice-panel/s)
  assert.match(html, /<form[^>]*class="relative[^"]*p-2.5/)
})

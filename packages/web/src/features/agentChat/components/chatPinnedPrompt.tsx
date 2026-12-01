import { Button } from "@trungpq15/lumora-core-web/components/controls"

/**
 * The user's message pinned over the top of the thread while its reply is read (pure view). Long messages are cut to two
 * lines; selecting it scrolls back to the message.
 */
export function ChatPinnedPrompt({
  text,
  label,
  onSelect,
}: Readonly<{ text: string; label: string; onSelect: () => void }>) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-4 pt-2 sm:px-6">
      <div className="pointer-events-auto mx-auto max-w-3xl">
        <Button
          aria-label={`${label}: ${text}`}
          className="h-auto w-full justify-start whitespace-normal rounded-xl border border-border bg-card/95 px-4 py-2.5 text-left font-normal shadow-sm backdrop-blur hover:bg-accent"
          onClick={onSelect}
          title={label}
          type="button"
          variant="ghost"
        >
          <span className="line-clamp-2 min-w-0 whitespace-pre-wrap break-words text-sm leading-6 text-foreground">
            {text}
          </span>
        </Button>
      </div>
    </div>
  )
}

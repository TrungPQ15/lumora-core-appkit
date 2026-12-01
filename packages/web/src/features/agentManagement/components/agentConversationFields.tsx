"use client"

import { Plus, Trash2 } from "lucide-react"
import type { AgentSkillDefinition } from "@trungpq15/lumora-ai-sdk"
import {
  Button,
  Input,
  Label,
  Textarea,
} from "@trungpq15/lumora-core-web/components/controls"
import { newSkill } from "@trungpq15/lumora-core-web/features/agentManagement/model/agentSessionSetupForm"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"

const maxStarters = 4
const maxSkills = 10

/** What an empty chat offers (Phase 17, Chatbot Studio's conversation settings): a placeholder and example prompts. */
export function ConversationStartersEditor({
  placeholder,
  prompts,
  disabled,
  onChange,
}: Readonly<{
  placeholder: string | null | undefined
  prompts: readonly string[] | null | undefined
  disabled: boolean
  onChange: (patch: {
    inputPlaceholder?: string | null
    starterPrompts?: string[] | null
  }) => void
}>) {
  const { t } = useLocale()
  const entries = prompts ?? []
  const setPrompt = (index: number, text: string) =>
    onChange({
      starterPrompts: entries.map((prompt, position) =>
        position === index ? text : prompt
      ),
    })

  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-sm font-semibold text-foreground">
          {t("agents.session.conversation")}
        </h4>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {t("agents.session.conversationHint")}
        </p>
      </div>
      <div className="space-y-1.5">
        <Label
          className="text-xs font-medium text-muted-foreground"
          htmlFor="agent-input-placeholder"
        >
          {t("agents.session.inputPlaceholder")}
        </Label>
        <Input
          disabled={disabled}
          id="agent-input-placeholder"
          maxLength={120}
          onChange={(event) =>
            onChange({ inputPlaceholder: event.target.value })
          }
          value={placeholder ?? ""}
        />
      </div>
      {entries.map((prompt, index) => (
        <div className="flex gap-2" key={index}>
          <Input
            aria-label={`${t("agents.session.starterPrompt")} ${index + 1}`}
            disabled={disabled}
            maxLength={200}
            onChange={(event) => setPrompt(index, event.target.value)}
            placeholder={t("agents.session.starterPrompt")}
            value={prompt}
          />
          <Button
            aria-label={`${t("agents.session.remove")} ${t("agents.session.starterPrompt")} ${index + 1}`}
            disabled={disabled}
            onClick={() =>
              onChange({
                starterPrompts: entries.filter(
                  (_, position) => position !== index
                ),
              })
            }
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      ))}
      <Button
        disabled={disabled || entries.length >= maxStarters}
        onClick={() => onChange({ starterPrompts: [...entries, ""] })}
        size="sm"
        type="button"
        variant="outline"
      >
        <Plus aria-hidden="true" />
        {t("agents.session.addStarter")}
      </Button>
    </div>
  )
}

/**
 * Skills (Phase 17, after AIP skills): the model sees each skill's name and description and loads its instructions with
 * skills.load only when a request needs them.
 */
export function SkillsEditor({
  skills,
  disabled,
  onChange,
}: Readonly<{
  skills: readonly AgentSkillDefinition[] | null | undefined
  disabled: boolean
  onChange: (skills: AgentSkillDefinition[] | null) => void
}>) {
  const { t } = useLocale()
  const entries = skills ?? []
  const setSkill = (index: number, patch: Partial<AgentSkillDefinition>) =>
    onChange(
      entries.map((skill, position) =>
        position === index ? { ...skill, ...patch } : skill
      )
    )

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-foreground">
          {t("agents.session.skills")}
        </h4>
        <Button
          disabled={disabled || entries.length >= maxSkills}
          onClick={() =>
            onChange([...entries, newSkill(entries.map((skill) => skill.name))])
          }
          size="sm"
          type="button"
          variant="outline"
        >
          <Plus aria-hidden="true" />
          {t("agents.session.addSkill")}
        </Button>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        {t("agents.session.skillsHint")}
      </p>
      {entries.map((skill, index) => (
        <div
          className="grid gap-2 rounded-md bg-muted/40 p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]"
          key={index}
        >
          <Input
            aria-label={t("agents.session.skillName")}
            className="font-mono"
            disabled={disabled}
            maxLength={40}
            onChange={(event) =>
              setSkill(index, { name: event.target.value.toLowerCase() })
            }
            placeholder={t("agents.session.skillName")}
            value={skill.name}
          />
          <Input
            aria-label={t("agents.session.skillDescription")}
            disabled={disabled}
            maxLength={300}
            onChange={(event) =>
              setSkill(index, { description: event.target.value })
            }
            placeholder={t("agents.session.skillDescription")}
            value={skill.description}
          />
          <Button
            aria-label={`${t("agents.session.remove")} ${skill.name}`}
            disabled={disabled}
            onClick={() => {
              const rest = entries.filter((_, position) => position !== index)
              onChange(rest.length ? rest : null)
            }}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <Trash2 aria-hidden="true" />
          </Button>
          <Textarea
            aria-label={t("agents.session.skillContent")}
            className="sm:col-span-3"
            disabled={disabled}
            maxLength={8000}
            onChange={(event) =>
              setSkill(index, { content: event.target.value })
            }
            placeholder={t("agents.session.skillContent")}
            rows={4}
            value={skill.content}
          />
        </div>
      ))}
    </div>
  )
}

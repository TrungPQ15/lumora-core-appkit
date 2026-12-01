"use client"

import { useMemo, useState, type SubmitEvent } from "react"
import { Database, KeyRound, Link2, RefreshCw } from "lucide-react"
import {
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@trungpq15/lumora-core-web/components/controls"
import {
  useCreateOntologyPackFromDatabaseMutation,
  useGetOntologyDatabaseSchemaQuery,
  useListOntologyDatabasesQuery,
} from "@trungpq15/lumora-core-web/features/ontologyManagement/api/ontologyManagementApi"
import { ontologyPackApiNameSchema } from "@trungpq15/lumora-core-web/features/ontologyManagement/model/ontologyContracts"
import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"
import { useLocale } from "@trungpq15/lumora-core-web/shared/i18n/useLocale"
import { fillMessage } from "@trungpq15/lumora-core-web/shared/lib/displayFormat"

type Props = Readonly<{
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreated: (packId: string) => void
}>

/**
 * Phase 23: builds a draft ontology from a database the server has configured for this organization. The person picks
 * the database and tables; Lumora writes one object type per table, links from foreign keys and the queries. Columns
 * whose names suggest secrets are left out. Names and descriptions are edited in the pack afterwards.
 */
export function CreatePackFromDatabaseDialog({
  open,
  onOpenChange,
  onCreated,
}: Props) {
  const { t } = useLocale()
  const databasesQuery = useListOntologyDatabasesQuery(undefined, {
    skip: !open,
  })
  const databases = databasesQuery.data?.databases ?? []
  const [database, setDatabase] = useState("")
  const chosenDatabase = database || databases[0]?.name || ""
  const schemaQuery = useGetOntologyDatabaseSchemaQuery(chosenDatabase, {
    skip: !open || !chosenDatabase,
  })
  const [tables, setTables] = useState<string[]>([])
  const [displayName, setDisplayName] = useState("")
  const [apiName, setApiName] = useState("")
  const [notice, setNotice] = useState("")
  const [create, state] = useCreateOntologyPackFromDatabaseMutation()
  const apiNameValid = ontologyPackApiNameSchema.safeParse(apiName).success
  const allTables = useMemo(
    () =>
      (schemaQuery.data?.tables ?? []).map((table) => ({
        ...table,
        key: `${table.schema}.${table.name}`,
      })),
    [schemaQuery.data]
  )

  function toggle(key: string, checked: boolean) {
    setTables((current) =>
      checked
        ? [...new Set([...current, key])]
        : current.filter((item) => item !== key)
    )
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("")
    try {
      const result = await create({
        database: chosenDatabase,
        apiName,
        displayName: displayName.trim(),
        tables,
      }).unwrap()
      onCreated(result.packId)
    } catch (error: unknown) {
      setNotice(getApiErrorMessage(error, t("ontology.database.failed")))
    }
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("ontology.database.title")}</DialogTitle>
          <DialogDescription>{t("ontology.database.hint")}</DialogDescription>
        </DialogHeader>
        {databasesQuery.isSuccess && databases.length === 0 ? (
          <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
            {t("ontology.database.none")}
          </p>
        ) : (
          <form className="space-y-4" onSubmit={submit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="database-name">
                  {t("ontology.database.database")}
                </Label>
                <Select
                  onValueChange={(value) => {
                    setDatabase(String(value))
                    setTables([])
                  }}
                  value={chosenDatabase}
                >
                  <SelectTrigger className="h-9 w-full" id="database-name">
                    <SelectValue>
                      {chosenDatabase || t("ontology.database.database")}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {databases.map((item) => (
                      <SelectItem key={item.name} value={item.name}>
                        {item.description
                          ? `${item.name} · ${item.description}`
                          : item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="database-pack-name">
                  {t("ontology.field.displayName")}
                </Label>
                <Input
                  id="database-pack-name"
                  maxLength={200}
                  onChange={(event) => setDisplayName(event.target.value)}
                  required
                  value={displayName}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="database-pack-api-name">
                  {t("ontology.field.apiName")}
                </Label>
                <Input
                  aria-describedby="database-pack-api-name-hint"
                  aria-invalid={apiName.length > 0 && !apiNameValid}
                  className="font-mono"
                  id="database-pack-api-name"
                  maxLength={100}
                  onChange={(event) => setApiName(event.target.value.trim())}
                  required
                  value={apiName}
                />
                <p
                  className="text-[11px] leading-4 text-muted-foreground"
                  id="database-pack-api-name-hint"
                >
                  {t("ontology.packApiNameHint")}
                </p>
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="flex w-full items-center justify-between gap-2 text-xs font-medium text-foreground">
                <span>{t("ontology.database.tables")}</span>
                <span className="font-normal text-muted-foreground">
                  {fillMessage(t("ontology.database.chosen"), {
                    count: tables.length,
                  })}
                </span>
              </legend>
              {schemaQuery.isFetching ? (
                <p
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                  role="status"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className="size-3.5 animate-spin"
                  />
                  {t("ontology.loading")}
                </p>
              ) : null}
              {schemaQuery.isError ? (
                <p className="text-xs text-destructive" role="alert">
                  {getApiErrorMessage(
                    schemaQuery.error,
                    t("ontology.database.schemaFailed")
                  )}
                </p>
              ) : null}
              <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
                {allTables.map((table) => {
                  const id = `database-table-${table.key}`
                  const hidden = table.columns.filter(
                    (column) => column.sensitive
                  ).length
                  return (
                    <label
                      className="flex min-w-0 items-start gap-3 rounded-md border border-border p-3"
                      htmlFor={id}
                      key={table.key}
                    >
                      <Checkbox
                        checked={tables.includes(table.key)}
                        id={id}
                        onCheckedChange={(checked) =>
                          toggle(table.key, checked === true)
                        }
                      />
                      <span className="min-w-0 flex-1 space-y-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <Database
                            aria-hidden="true"
                            className="size-3.5 text-muted-foreground"
                          />
                          <code className="font-mono text-xs text-foreground">
                            {table.key}
                          </code>
                          <Badge variant="secondary">
                            {fillMessage(t("ontology.database.columns"), {
                              count: table.columns.length - hidden,
                            })}
                          </Badge>
                          {table.primaryKey.length > 0 ? (
                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                              <KeyRound aria-hidden="true" className="size-3" />
                              {table.primaryKey.join(", ")}
                            </span>
                          ) : null}
                          {table.foreignKeys.length > 0 ? (
                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                              <Link2 aria-hidden="true" className="size-3" />
                              {table.foreignKeys
                                .map((key) => key.targetTable)
                                .join(", ")}
                            </span>
                          ) : null}
                        </span>
                        <span className="block truncate text-[11px] text-muted-foreground">
                          {table.columns
                            .filter((column) => !column.sensitive)
                            .map((column) => column.name)
                            .join(", ")}
                        </span>
                        {hidden > 0 ? (
                          <span className="block text-[11px] text-warning-foreground">
                            {fillMessage(t("ontology.database.sensitive"), {
                              count: hidden,
                            })}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>

            {notice ? (
              <p className="text-xs text-destructive" role="alert">
                {notice}
              </p>
            ) : null}
            <DialogFooter>
              <Button
                onClick={() => onOpenChange(false)}
                type="button"
                variant="outline"
              >
                {t("common.cancel")}
              </Button>
              <Button
                disabled={
                  state.isLoading ||
                  !apiNameValid ||
                  !displayName.trim() ||
                  tables.length === 0 ||
                  !chosenDatabase
                }
                type="submit"
              >
                {state.isLoading ? (
                  <RefreshCw aria-hidden="true" className="animate-spin" />
                ) : null}
                {t("ontology.database.create")}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

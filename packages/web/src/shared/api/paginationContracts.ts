import { z } from "zod"

export enum SortDirection {
  Asc = "Asc",
  Desc = "Desc",
}

export const pageQuerySchema = z.object({
  page: z.number().int().positive().optional(),
  pageSize: z.number().int().positive().max(100).optional(),
  searchTerm: z.string().max(100).optional(),
  sortBy: z.string().max(100).optional(),
  sortDirection: z.enum(SortDirection).optional(),
})

export const pagedResultSchema = <TSchema extends z.ZodType>(
  itemSchema: TSchema
) =>
  z.object({
    data: z.array(itemSchema),
    page: z.number().int().nonnegative(),
    totalPages: z.number().int().nonnegative(),
    pageSize: z.number().int().positive(),
    totalItems: z.number().int().nonnegative(),
  })

export type PageQuery = z.infer<typeof pageQuerySchema>
export type PagedResult<TItem> = {
  data: TItem[]
  page: number
  totalPages: number
  pageSize: number
  totalItems: number
}

import { getApiErrorMessage } from "@trungpq15/lumora-core-web/shared/api/apiError"

export type WidgetState<TData> =
  | Readonly<{ status: "loading" }>
  | Readonly<{
      status: "error"
      message: string
      retry?: () => void
      retrying?: boolean
    }>
  | Readonly<{ status: "ready"; data: TData }>

type QueryResultLike<TSource> = Readonly<{
  currentData?: TSource
  isError: boolean
  error?: unknown
  isFetching: boolean
  refetch: () => unknown
}>

/** Adapts an RTK Query result to a widget state; failures keep a safe message and a retry action. */
export function toWidgetState<TSource, TData>(
  query: QueryResultLike<TSource>,
  fallbackMessage: string,
  select: (source: TSource) => TData
): WidgetState<TData> {
  if (query.isError) {
    return {
      status: "error",
      message: getApiErrorMessage(query.error, fallbackMessage),
      retry: () => {
        void query.refetch()
      },
      retrying: query.isFetching,
    }
  }

  if (query.currentData === undefined) return { status: "loading" }
  return { status: "ready", data: select(query.currentData) }
}

export function mapWidgetState<TData, TResult>(
  state: WidgetState<TData>,
  map: (data: TData) => TResult
): WidgetState<TResult> {
  return state.status === "ready"
    ? { status: "ready", data: map(state.data) }
    : state
}

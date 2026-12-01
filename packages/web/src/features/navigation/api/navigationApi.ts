import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  getRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  navigationLayoutSchema,
  type NavigationGroup,
  type NavigationLayout,
} from "@trungpq15/lumora-core-web/features/navigation/model/navigationLayout"

const layoutTag = { type: ApiTag.NavigationLayout, id: "CURRENT" } as const

export const navigationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getNavigationLayout: build.query<NavigationLayout, void>({
      query: () => getRequest(apiEndpoints.navigationLayout),
      transformResponse: (response: unknown) =>
        navigationLayoutSchema.parse(response),
      providesTags: [layoutTag],
    }),
    /** `null` goes back to the default layout. */
    updateNavigationLayout: build.mutation<
      NavigationLayout,
      readonly NavigationGroup[] | null
    >({
      query: (groups) =>
        putRequest(apiEndpoints.navigationLayout, { body: { groups } }),
      transformResponse: (response: unknown) =>
        navigationLayoutSchema.parse(response),
      async onQueryStarted(_groups, { dispatch, queryFulfilled }) {
        const { data } = await queryFulfilled
        dispatch(
          navigationApi.util.upsertQueryData(
            "getNavigationLayout",
            undefined,
            data
          )
        )
      },
    }),
  }),
})

export const {
  useGetNavigationLayoutQuery,
  useUpdateNavigationLayoutMutation,
} = navigationApi

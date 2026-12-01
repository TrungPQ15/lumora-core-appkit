import { baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import { z } from "zod"

const brandingImageResponseSchema = z.object({ url: z.string() })

function imageForm(image: Blob): FormData {
  const form = new FormData()
  form.append("File", image, "image.png")
  return form
}

/** Tenant logos (platform admins) and the signed-in user's avatar. */
export const brandingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadTenantLogo: build.mutation<string, { tenantId: string; image: Blob }>(
      {
        query: ({ tenantId, image }) =>
          putRequest(apiEndpoints.tenants.logo(tenantId), {
            body: imageForm(image),
          }),
        transformResponse: (response: unknown) =>
          brandingImageResponseSchema.parse(response).url,
      }
    ),
    removeTenantLogo: build.mutation<void, string>({
      query: (tenantId) => deleteRequest(apiEndpoints.tenants.logo(tenantId)),
    }),
    uploadMyAvatar: build.mutation<string, Blob>({
      query: (image) =>
        putRequest(apiEndpoints.users.myAvatar, { body: imageForm(image) }),
      transformResponse: (response: unknown) =>
        brandingImageResponseSchema.parse(response).url,
    }),
    removeMyAvatar: build.mutation<void, void>({
      query: () => deleteRequest(apiEndpoints.users.myAvatar),
    }),
  }),
})

export const {
  useUploadTenantLogoMutation,
  useRemoveTenantLogoMutation,
  useUploadMyAvatarMutation,
  useRemoveMyAvatarMutation,
} = brandingApi

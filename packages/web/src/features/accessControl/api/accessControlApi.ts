import {
  ApiTag,
  ApiTagId,
  baseApi,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  createRoleRequestSchema,
  pagedRoleResponseSchema,
  permissionGroupResponseListSchema,
  roleListQuerySchema,
  roleIdSchema,
  roleResponseSchema,
  setRolePermissionsRequestSchema,
  updateRoleRequestSchema,
  type CreateRoleRequest,
  type PagedRoleResponse,
  type PermissionGroupResponse,
  type RoleListQuery,
  type RoleResponse,
  type SetRolePermissionsRequest,
  type UpdateRoleRequest,
} from "@trungpq15/lumora-core-web/features/accessControl/model/accessControlContracts"

export const accessControlApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listPermissions: build.query<PermissionGroupResponse[], void>({
      query: () => getRequest(apiEndpoints.permissions.list),
      transformResponse: (response: unknown) =>
        permissionGroupResponseListSchema.parse(response),
    }),
    listRoles: build.query<PagedRoleResponse, RoleListQuery>({
      query: (query) =>
        getRequest(apiEndpoints.roles.list, {
          params: roleListQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        pagedRoleResponseSchema.parse(response),
      providesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
    createRole: build.mutation<RoleResponse, CreateRoleRequest>({
      query: (body) =>
        postRequest(apiEndpoints.roles.list, {
          body: createRoleRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        roleResponseSchema.parse(response),
      invalidatesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
    updateRole: build.mutation<
      RoleResponse,
      UpdateRoleRequest & { roleId: number }
    >({
      query: ({ roleId, ...body }) =>
        putRequest(apiEndpoints.roles.byId(roleIdSchema.parse(roleId)), {
          body: updateRoleRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        roleResponseSchema.parse(response),
      invalidatesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
    setRolePermissions: build.mutation<
      RoleResponse,
      SetRolePermissionsRequest & { roleId: number }
    >({
      query: ({ roleId, ...body }) =>
        putRequest(apiEndpoints.roles.permissions(roleIdSchema.parse(roleId)), {
          body: setRolePermissionsRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        roleResponseSchema.parse(response),
      invalidatesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
    activateRole: build.mutation<void, number>({
      query: (roleId) =>
        postRequest(apiEndpoints.roles.activate(roleIdSchema.parse(roleId))),
      invalidatesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
    deactivateRole: build.mutation<void, number>({
      query: (roleId) =>
        postRequest(apiEndpoints.roles.deactivate(roleIdSchema.parse(roleId))),
      invalidatesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
    deleteRole: build.mutation<void, number>({
      query: (roleId) =>
        deleteRequest(apiEndpoints.roles.byId(roleIdSchema.parse(roleId))),
      invalidatesTags: [{ type: ApiTag.Roles, id: ApiTagId.List }],
    }),
  }),
})

export const {
  useActivateRoleMutation,
  useDeactivateRoleMutation,
  useCreateRoleMutation,
  useDeleteRoleMutation,
  useListPermissionsQuery,
  useListRolesQuery,
  useSetRolePermissionsMutation,
  useUpdateRoleMutation,
} = accessControlApi

import {
  baseApi,
  ApiTag,
  ApiTagId,
} from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import {
  invitationIdSchema,
  invitationListQuerySchema,
  pagedInvitationResponseSchema,
  type InvitationListQuery,
  type PagedInvitationResponse,
  createUserRoleRequestSchema,
  inviteUserRequestSchema,
  userInvitationResponseSchema,
  type InviteUserRequest,
  type UserInvitationResponse,
  pagedUserResponseSchema,
  removeUserRoleArgsSchema,
  userIdSchema,
  userListQuerySchema,
  userRoleResponseSchema,
  type CreateUserRoleRequest,
  type PagedUserResponse,
  type RemoveUserRoleArgs,
  type UserId,
  type UserListQuery,
  type UserRoleResponse,
} from "@trungpq15/lumora-core-web/features/userManagement/model/userManagementContracts"

/** The invitation list shares the Users tag; its own id keeps it apart from the account list. */
const invitationsTag = { type: ApiTag.Users, id: "invitations" } as const

export const userManagementApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    inviteUser: build.mutation<UserInvitationResponse, InviteUserRequest>({
      query: (body) =>
        postRequest(apiEndpoints.userInvitations.invite, {
          body: inviteUserRequestSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        userInvitationResponseSchema.parse(response),
      invalidatesTags: [invitationsTag],
    }),
    listInvitations: build.query<PagedInvitationResponse, InvitationListQuery>({
      query: (query) =>
        getRequest(apiEndpoints.userInvitations.list, {
          params: invitationListQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        pagedInvitationResponseSchema.parse(response),
      providesTags: [invitationsTag],
    }),
    resendInvitation: build.mutation<UserInvitationResponse, string>({
      query: (id) =>
        postRequest(
          apiEndpoints.userInvitations.resend(invitationIdSchema.parse(id))
        ),
      transformResponse: (response: unknown) =>
        userInvitationResponseSchema.parse(response),
      invalidatesTags: [invitationsTag],
    }),
    revokeInvitation: build.mutation<void, string>({
      query: (id) =>
        deleteRequest(
          apiEndpoints.userInvitations.byId(invitationIdSchema.parse(id))
        ),
      invalidatesTags: [invitationsTag],
    }),
    listUsers: build.query<PagedUserResponse, UserListQuery>({
      query: (query) =>
        getRequest(apiEndpoints.users.list, {
          params: userListQuerySchema.parse(query),
        }),
      transformResponse: (response: unknown) =>
        pagedUserResponseSchema.parse(response),
      providesTags: [{ type: ApiTag.Users, id: ApiTagId.List }],
    }),
    activateUser: build.mutation<void, UserId>({
      query: (id) =>
        postRequest(apiEndpoints.users.activate(userIdSchema.parse(id))),
      invalidatesTags: [{ type: ApiTag.Users, id: ApiTagId.List }],
    }),
    deactivateUser: build.mutation<void, UserId>({
      query: (id) =>
        postRequest(apiEndpoints.users.deactivate(userIdSchema.parse(id))),
      invalidatesTags: [{ type: ApiTag.Users, id: ApiTagId.List }],
    }),
    /** Ends the person's membership in the current tenant; the account stays. */
    removeUserFromTenant: build.mutation<void, UserId>({
      query: (id) =>
        deleteRequest(apiEndpoints.users.membership(userIdSchema.parse(id))),
      invalidatesTags: [{ type: ApiTag.Users, id: ApiTagId.List }],
    }),
    deleteUser: build.mutation<void, UserId>({
      query: (id) =>
        deleteRequest(apiEndpoints.users.byId(userIdSchema.parse(id))),
      invalidatesTags: [{ type: ApiTag.Users, id: ApiTagId.List }],
    }),
    listUserRoles: build.query<UserRoleResponse[], UserId>({
      query: (userId) =>
        getRequest(apiEndpoints.users.roles(userIdSchema.parse(userId))),
      transformResponse: (response: unknown) =>
        userRoleResponseSchema.array().parse(response),
      providesTags: (_result, _error, userId) => [
        { type: ApiTag.UserRoles, id: userId },
      ],
    }),
    assignUserRole: build.mutation<UserRoleResponse, CreateUserRoleRequest>({
      query: (request) =>
        postRequest(apiEndpoints.users.roles(request.userId), {
          body: createUserRoleRequestSchema.parse(request),
        }),
      transformResponse: (response: unknown) =>
        userRoleResponseSchema.parse(response),
      invalidatesTags: (_result, _error, request) => [
        { type: ApiTag.UserRoles, id: request.userId },
      ],
    }),
    removeUserRole: build.mutation<void, RemoveUserRoleArgs>({
      query: (args) => {
        const { userId, roleId } = removeUserRoleArgsSchema.parse(args)
        return deleteRequest(apiEndpoints.users.role(userId, roleId))
      },
      invalidatesTags: (_result, _error, request) => [
        { type: ApiTag.UserRoles, id: request.userId },
      ],
    }),
  }),
})

export const {
  useInviteUserMutation,
  useListInvitationsQuery,
  useResendInvitationMutation,
  useRevokeInvitationMutation,
  useActivateUserMutation,
  useDeactivateUserMutation,
  useDeleteUserMutation,
  useRemoveUserFromTenantMutation,
  useAssignUserRoleMutation,
  useListUserRolesQuery,
  useListUsersQuery,
  useRemoveUserRoleMutation,
} = userManagementApi

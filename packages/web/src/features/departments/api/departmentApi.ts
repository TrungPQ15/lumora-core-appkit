import { ApiTag, baseApi } from "@trungpq15/lumora-core-web/shared/api/baseApi"
import { apiEndpoints } from "@trungpq15/lumora-core-web/shared/api/endpointPaths"
import {
  deleteRequest,
  getRequest,
  postRequest,
  putRequest,
} from "@trungpq15/lumora-core-web/shared/api/requestBuilders"
import { z } from "zod"
import {
  addDepartmentMembersResponseSchema,
  departmentCandidateSchema,
  departmentMembersPageSchema,
  departmentSchema,
  saveDepartmentSchema,
  type Department,
  type DepartmentCandidate,
  type DepartmentMembersPage,
  type SaveDepartment,
} from "@trungpq15/lumora-core-web/features/departments/model/departmentContracts"

const listTag = { type: ApiTag.Departments, id: "LIST" } as const
const membersTag = (departmentId: string) =>
  ({ type: ApiTag.Departments, id: `MEMBERS-${departmentId}` }) as const

export const departmentApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listDepartments: build.query<Department[], void>({
      query: () => getRequest(apiEndpoints.departments.list),
      transformResponse: (response: unknown) =>
        departmentSchema.array().parse(response),
      providesTags: [listTag],
    }),
    createDepartment: build.mutation<Department, SaveDepartment>({
      query: (body) =>
        postRequest(apiEndpoints.departments.list, {
          body: saveDepartmentSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        departmentSchema.parse(response),
      invalidatesTags: [listTag],
    }),
    updateDepartment: build.mutation<
      Department,
      { id: string; body: SaveDepartment }
    >({
      query: ({ id, body }) =>
        putRequest(apiEndpoints.departments.byId(id), {
          body: saveDepartmentSchema.parse(body),
        }),
      transformResponse: (response: unknown) =>
        departmentSchema.parse(response),
      invalidatesTags: [listTag],
    }),
    deleteDepartment: build.mutation<void, string>({
      query: (id) => deleteRequest(apiEndpoints.departments.byId(id)),
      invalidatesTags: [listTag],
    }),
    // Each user's departments as dot-joined paths ("LHMC.LHO"); users without a department are left out.
    getDepartmentUserPaths: build.query<
      Record<string, string[]>,
      readonly string[]
    >({
      query: (userIds) =>
        getRequest(apiEndpoints.departments.userPaths(userIds)),
      transformResponse: (response: unknown) =>
        z.record(z.string(), z.string().array()).parse(response),
      providesTags: [listTag],
    }),
    listDepartmentMembers: build.query<
      DepartmentMembersPage,
      { id: string; searchTerm?: string; page: number; pageSize: number }
    >({
      query: ({ id, ...params }) =>
        getRequest(apiEndpoints.departments.members(id), { params }),
      transformResponse: (response: unknown) =>
        departmentMembersPageSchema.parse(response),
      providesTags: (_result, _error, { id }) => [membersTag(id)],
    }),
    listDepartmentCandidates: build.query<
      DepartmentCandidate[],
      { id: string; searchTerm?: string; includeAssigned?: boolean }
    >({
      query: ({ id, searchTerm, includeAssigned }) =>
        getRequest(apiEndpoints.departments.candidates(id), {
          params: {
            ...(searchTerm ? { searchTerm } : {}),
            ...(includeAssigned ? { includeAssigned: true } : {}),
          },
        }),
      transformResponse: (response: unknown) =>
        departmentCandidateSchema.array().parse(response),
      providesTags: (_result, _error, { id }) => [membersTag(id)],
    }),
    // Moving people changes other departments too, so every department list and count is refreshed.
    addDepartmentMembers: build.mutation<
      { added: number; alreadyMembers: number; moved: number },
      { id: string; userIds: string[]; moveFromOtherDepartments?: boolean }
    >({
      query: ({ id, userIds, moveFromOtherDepartments }) =>
        postRequest(apiEndpoints.departments.members(id), {
          body: {
            userIds,
            moveFromOtherDepartments: Boolean(moveFromOtherDepartments),
          },
        }),
      transformResponse: (response: unknown) =>
        addDepartmentMembersResponseSchema.parse(response),
      invalidatesTags: [ApiTag.Departments],
    }),
    transferDepartmentMember: build.mutation<
      void,
      { id: string; userId: string; departmentId: string }
    >({
      query: ({ id, userId, departmentId }) =>
        postRequest(apiEndpoints.departments.transfer(id, userId), {
          body: { departmentId },
        }),
      invalidatesTags: [ApiTag.Departments],
    }),
    removeDepartmentMember: build.mutation<
      void,
      { id: string; userId: string }
    >({
      query: ({ id, userId }) =>
        deleteRequest(apiEndpoints.departments.member(id, userId)),
      invalidatesTags: (_result, _error, { id }) => [membersTag(id), listTag],
    }),
  }),
})

export const {
  useListDepartmentsQuery,
  useGetDepartmentUserPathsQuery,
  useCreateDepartmentMutation,
  useUpdateDepartmentMutation,
  useDeleteDepartmentMutation,
  useListDepartmentMembersQuery,
  useListDepartmentCandidatesQuery,
  useAddDepartmentMembersMutation,
  useTransferDepartmentMemberMutation,
  useRemoveDepartmentMemberMutation,
} = departmentApi

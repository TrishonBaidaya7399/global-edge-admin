// src/store/apis/programApi.ts

import { baseApi } from './baseApi';
import { tagTypes } from './tagtypes';

const programApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPrograms: build.query({
      query: (params: {
        page?: number;
        limit?: number;
        search?: string;
        degree_type?: string;
        university?: string;
        category?: string;
      }) => ({
        url: '/program',
        method: 'GET',
        params,
      }),
      providesTags: [tagTypes.program],
    }),
    createProgram: build.mutation({
      query: (data: any) => ({
        url: '/program',
        method: 'POST',
        data,
      }),
      invalidatesTags: [tagTypes.program],
    }),

    updateProgram: build.mutation({
      query: ({ id, data }: { id: string; data: any }) => ({
        url: `/program/${id}`,
        method: 'PUT',
        data,
      }),
      invalidatesTags: [tagTypes.program],
    }),

    getProgramById: build.query({
      query: (id: string) => ({
        url: `/program/get-program-by-id/${id}`,
        method: 'GET',
      }),
    }),

    deleteProgram: build.mutation({
      query: (id: string) => ({
        url: `/program/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.program],
    }),
  }),
});

export const {
  useGetProgramsQuery,
  useGetProgramByIdQuery,
  useCreateProgramMutation,
  useUpdateProgramMutation,
  useDeleteProgramMutation,
} = programApi;

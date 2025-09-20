import { baseApi } from './baseApi';
import { tagTypes } from './tagtypes';

const universityApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUniversities: build.query({
      query: ({
        page,
        limit,
        select,
      }: {
        page: number;
        limit: number;
        select?: string;
      }) => ({
        url: `/university?page=${page}&limit=${limit}&select=${select}`,
        method: 'GET',
      }),
      providesTags: [tagTypes.universities],
    }),
    addUniversities: build.mutation({
      query: (data) => ({
        url: '/university/create',
        method: 'POST',
        data,
      }),
      invalidatesTags: [tagTypes.universities],
    }),

    updateUniversity: build.mutation({
      query: ({ id, data }: { id: string; data: any }) => ({
        url: `/university/${id}`,
        method: 'PATCH',
        data,
      }),
      invalidatesTags: [tagTypes.universities],
    }),

    deleteUniversity: build.mutation({
      query: (id: string) => ({
        url: `/university/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.universities],
    }),

    getSingleUniversity: build.query({
      query: (id: string) => ({
        url: `/university/get-by-id/${id}`,
        method: 'GET',
      }),
      providesTags: [tagTypes.universities],
    }),
  }),
});

export const {
  useGetUniversitiesQuery,
  useAddUniversitiesMutation,
  useGetSingleUniversityQuery,
  useUpdateUniversityMutation,
  useDeleteUniversityMutation,
} = universityApi;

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
  }),
});

export const { useGetUniversitiesQuery, useAddUniversitiesMutation } =
  universityApi;

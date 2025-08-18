import { baseApi } from './baseApi';

const universityApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUniversities: build.query({
      query: ({ page, limit }: { page: number; limit: number }) => ({
        url: `/university?page=${page}&limit=${limit}`,
        method: 'GET',
      }),
    }),
    addUniversities: build.mutation({
      query: (data) => ({
        url: '/university/create',
        method: 'POST',
        data,
      }),
    }),
  }),
});

export const { useGetUniversitiesQuery, useAddUniversitiesMutation } =
  universityApi;

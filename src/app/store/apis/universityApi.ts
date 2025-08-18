import { baseApi } from './baseApi';

const universityApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getUniversities: build.query({
      query: () => ({
        url: '/university',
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

import { baseApi } from './baseApi';

const applicationApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllApplications: build.query({
      query: (params: {
        startDate?: string;
        endDate?: string;
        page?: number;
        limit: number;
        program?: string;
        status?: string;
      }) => ({
        url: '/application',
        method: 'GET',
        params,
      }),
    }),
  }),
});

export const { useGetAllApplicationsQuery } = applicationApi;

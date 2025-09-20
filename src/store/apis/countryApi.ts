import { baseApi } from './baseApi';

const countryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCountries: build.query({
      query: () => ({
        url: '/country',
        method: 'GET',
      }),
    }),
  }),
});

export const { useGetCountriesQuery } = countryApi;

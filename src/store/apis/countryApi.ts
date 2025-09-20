import { baseApi } from './baseApi';
import { tagTypes } from './tagtypes';

const countryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCountries: build.query({
      query: () => ({
        url: '/country',
        method: 'GET',
      }),
      providesTags: [tagTypes.country],
    }),

    createCountry: build.mutation({
      query: (data: any) => ({
        url: '/country/create',
        method: 'POST',
        data,
      }),
      invalidatesTags: [tagTypes.country],
    }),
    updateCountry: build.mutation({
      query: ({ data, id }: { data: any; id: string }) => ({
        url: `/country/update/${id}`,
        method: 'PATCH',
        data,
      }),
      invalidatesTags: [tagTypes.country],
    }),
    deleteCountry: build.mutation({
      query: (id: string) => ({
        url: `/country/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.country],
    }),
  }),
});

export const {
  useGetCountriesQuery,
  useCreateCountryMutation,
  useUpdateCountryMutation,
  useDeleteCountryMutation,
} = countryApi;

import { baseApi } from './baseApi';
import { tagTypes } from './tagtypes';

const categoryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCategories: build.query({
      query: (params: { select?: string; tree?: boolean }) => ({
        url: '/category',
        method: 'GET',
        params,
      }),
      providesTags: [tagTypes.category],
    }),
    createCategory: build.mutation({
      query: (data: any) => ({
        url: '/category',
        method: 'POST',
        data,
      }),
      invalidatesTags: [tagTypes.category],
    }),

    updateCategory: build.mutation({
      query: ({ id, data }: { id: string; data: any }) => ({
        url: `/category/${id}`,
        method: 'PATCH',
        data,
      }),
      invalidatesTags: [tagTypes.category],
    }),

    deleteCategory: build.mutation({
      query: (id: string) => ({
        url: `/category/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [tagTypes.category],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;

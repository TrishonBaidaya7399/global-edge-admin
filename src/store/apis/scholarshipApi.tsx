import { ICreateScholarship, IScholarship } from '@/types/scholarship';
import { baseApi } from './baseApi';
import { tagTypes } from './tagtypes';

// Define the response type for API calls
interface ApiResponse<T> {
  message: string;
  data: T;
}

// Inject endpoints into the baseApi
const scholarshipApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // Get all scholarships with optional filters
    getAllScholarships: build.query<
      ApiResponse<IScholarship[]>,
      Record<string, any>
    >({
      query: (params) => ({
        url: '/scholarship',
        method: 'GET',
        params,
      }),
      providesTags: [tagTypes.Scholarships],
    }),

    // Get a scholarship by ID
    getScholarshipById: build.query<ApiResponse<IScholarship>, string>({
      query: (id) => ({
        url: `/scholarship/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [
        { type: tagTypes.Scholarships, id },
      ],
    }),

    // Add a new scholarship
    addScholarship: build.mutation<
      ApiResponse<IScholarship>,
      Partial<ICreateScholarship>
    >({
      query: (scholarshipData) => ({
        url: '/scholarship',
        method: 'POST',
        data: scholarshipData,
      }),
      invalidatesTags: [tagTypes.Scholarships],
    }),

    // Update a scholarship by ID
    updateScholarship: build.mutation<
      ApiResponse<IScholarship>,
      { id: string; data: Partial<ICreateScholarship> }
    >({
      query: ({ id, data }) => ({
        url: `/scholarship/${id}`,
        method: 'PUT',
        data,
      }),
      invalidatesTags: (result, error, { id }) => [
        tagTypes.Scholarships,
        { type: tagTypes.Scholarships, id },
      ],
    }),

    // Delete a scholarship by ID
    deleteScholarship: build.mutation<ApiResponse<IScholarship>, string>({
      query: (id) => ({
        url: `/scholarship/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        tagTypes.Scholarships,
        { type: tagTypes.Scholarships, id },
      ],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetAllScholarshipsQuery,
  useGetScholarshipByIdQuery,
  useAddScholarshipMutation,
  useUpdateScholarshipMutation,
  useDeleteScholarshipMutation,
} = scholarshipApi;

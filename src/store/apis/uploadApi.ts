import { baseApi } from './baseApi';

const uploadApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    uploadImage: build.mutation({
      query: (formData) => {
        return {
          url: '/upload/upload-image',
          method: 'POST',
          //   headers: {
          //     'Content-Type': 'multipart/form-data',
          //   },
          data: formData,
        };
      },
      // invalidatesTags: [tagTypes.upload], // Uncomment and add tag if needed for cache invalidation
    }),

    uploadDocument: build.mutation<
      {
        success: boolean;
        statusCode: number;
        message: string;
        data: { fileUrl: string; fileKey: string };
      },
      FormData
    >({
      query: (formData) => {
        return {
          url: '/upload-document',
          method: 'POST',
          body: formData,
        };
      },
      // invalidatesTags: [tagTypes.upload], // Uncomment if needed
    }),
  }),
});

export const { useUploadImageMutation, useUploadDocumentMutation } = uploadApi;

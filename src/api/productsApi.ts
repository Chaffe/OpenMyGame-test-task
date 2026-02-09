import { baseApi } from "./baseApi";
import type { TableRow } from "../types/entity";

export type UpdateProductPayload = Partial<Omit<TableRow, "id">>;

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<TableRow[], void>({
      query: () => "/products",
      transformResponse: (response: TableRow[]) => response,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Products" as const, id })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    updateProduct: build.mutation<TableRow, { id: string; payload: UpdateProductPayload }>({
      query: ({ id, payload }) => ({
        url: `/products/${id}`,
        method: "PATCH",
        body: payload,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: "Products", id }],
    }),
  }),
});

export const { useGetProductsQuery, useUpdateProductMutation } = productsApi;

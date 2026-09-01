import { Product, ProductsResponse } from "@/interface/Product";
import { apiSlice } from "./apiSlice";

type QueryParameters = {
  page: number;
  limit: number;
  keyword: string;
  status: Product["status"];
  seller_id: string;
  sort_by:
    | `a_z`
    | `z_a`
    | `low_to_high`
    | `high_to_low`
    | `date-asc`
    | `date-desc`;
  category: string;
};

type createProductData = {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  image: string;
};

type updateProductData = {
  id: number;
  title?: string;
  description?: string;
  status?: Product["status"];
  original_price?: string;
  second_hand_price?: string;
  size?: string;
  condition?: string;
  color?: string;
  quantity?: number;
  category?: number;
  width_cm?: number | null;
  height_cm?: number | null;
  depth_cm?: number | null;
  start_drop_cm?: number | null;
  chest_bust?: number;
  waist?: number;
  hip?: number;
  inseam?: number;
  foot_size_us?: number;
  top_length?: number | null;
  bottom_length?: number | null;
  shoulder?: number | null;
  sleeve?: number | null;
};

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetProducts: builder.query<ProductsResponse, Partial<QueryParameters>>({
      query: (params) => ({
        url: "/products",
        params: {
          page: params.page ?? 1,
          limit: params.limit ?? 20,
          keyword: params.keyword ?? "",
          status: params.status ?? "",
          seller_id: params.seller_id ?? "",
          sort_by: params.sort_by ?? "",
          category: params.category ?? "",
        },
      }),
      providesTags: ["product"],
    }),
    GetProduct: builder.query<Product, number>({
      query: (id) => ({ url: `/products/${id}/` }),
      providesTags: ["product"],
    }),
    CreateProduct: builder.mutation<Product, createProductData>({
      query: (body) => ({ url: "/products/", method: "POST", body }),
      invalidatesTags: ["product"],
    }),
    UpdateProduct: builder.mutation<Product, updateProductData>({
      query: ({ id, ...body }) => ({
        url: `/products/${id}/`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["product"],
    }),
    DeleteProduct: builder.mutation<void, number>({
      query: (id) => ({ url: `/products/${id}/`, method: "DELETE" }),
      invalidatesTags: ["product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApiSlice;

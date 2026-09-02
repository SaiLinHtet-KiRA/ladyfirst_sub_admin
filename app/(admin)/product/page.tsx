"use client";

import { useGetProductsQuery } from "@/store/api/product";
import { ProductCard, SearchBar, Pagination, SortDropdown, SortOption } from "@/components/Product";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

const DEFAULT_LIMIT = 20;

const sortOptions: SortOption[] = [
  { value: "date-desc", label: "Newest First" },
  { value: "date-asc", label: "Oldest First" },
  { value: "a_z", label: "Name A → Z" },
  { value: "z_a", label: "Name Z → A" },
  { value: "low_to_high", label: "Price Low → High" },
  { value: "high_to_low", label: "Price High → Low" },
];

export default function Page() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("keyword") || "";
  const sortBy = searchParams.get("sort_by") || "date-desc";

  const { data, isLoading } = useGetProductsQuery({
    page,
    limit: DEFAULT_LIMIT,
    keyword: search,
    sort_by: sortBy as "a_z" | "z_a" | "low_to_high" | "high_to_low" | "date-asc" | "date-desc",
  });

  const products = data?.products ?? [];

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    if (key !== "page") params.delete("page");
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Products</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1">
          <SearchBar
            value={search}
            onChange={(v) => updateParam("keyword", v)}
            placeholder="Search products..."
          />
        </div>
        <SortDropdown
          options={sortOptions}
          value={sortBy}
          onChange={(v) => updateParam("sort_by", v)}
          placeholder="Sort by"
        />
        <Link
          href="/product/new"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Create Product
        </Link>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20 text-muted text-sm">
          Loading...
        </div>
      ) : products.length === 0 ? (
        <div className="flex items-center justify-center py-20 text-muted text-sm">
          No products found
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={data?.current_page ?? page}
            totalPages={data?.total_pages ?? 1}
            onPageChange={(p) => updateParam("page", String(p))}
          />
        </>
      )}
    </div>
  );
}

"use client";

import { Product } from "@/interface/Product";
import Image from "next/image";
import Link from "next/link";
import { useAppDispatch } from "@/store/store";
import { productApiSlice } from "@/store/api/product";

const statusColor: Record<Product["status"], string> = {
  active: "bg-emerald-500/20 text-emerald-400",
  sold: "bg-blue-500/20 text-blue-400",
  pending: "bg-yellow-500/20 text-yellow-400",
  expired: "bg-gray-500/20 text-gray-400",
  destroyed: "bg-red-500/20 text-red-400",
  donated: "bg-purple-500/20 text-purple-400",
  returned: "bg-orange-500/20 text-orange-400",
  bidding: "bg-cyan-500/20 text-cyan-400",
};

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  const handlePrefetch = () => {
    dispatch(productApiSlice.endpoints.GetProduct.initiate(product.id));
  };

  return (
    <Link
      href={`/product/${product.id}`}
      onMouseEnter={handlePrefetch}
      className="block rounded-xl border border-border bg-card hover:bg-card-hover transition-colors p-4 space-y-3"
    >
      <div className="relative aspect-square rounded-lg overflow-hidden bg-background">
        {product.images?.[0]?.image ? (
          <Image
            src={product.images[0].image}
            alt={product.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-muted text-sm">
            No Image
          </div>
        )}
        <span className={`absolute top-2 left-2 text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[product.status]}`}>
          {product.status}
        </span>
      </div>

      <div className="space-y-1.5">
        <h3 className="text-sm font-medium text-foreground line-clamp-2">
          {product.title}
        </h3>
        <p className="text-xs text-muted">{product.category_name}</p>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-foreground">
          ฿{product.second_hand_price}
        </span>
        {product.original_price !== product.second_hand_price && (
          <span className="text-xs text-muted line-through">
            ฿{product.original_price}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-muted pt-1 border-t border-border">
        <span>{product.seller_details?.username}</span>
        <span>{product.human_view_count} views</span>
      </div>
    </Link>
  );
}

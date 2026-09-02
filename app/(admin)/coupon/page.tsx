"use client";

import { useGetCouponsQuery, useGetCouponUsagesQuery } from "@/store/api/coupon";
import { LoadingState, EmptyState } from "@/components/Dashboard";
import { useState } from "react";

export default function CouponPage() {
  const { data: coupons, isLoading: isLoadingCoupons } = useGetCouponsQuery();
  const { data: usages, isLoading: isLoadingUsages } = useGetCouponUsagesQuery();
  const [tab, setTab] = useState<"coupons" | "usages">("coupons");

  const isLoading = tab === "coupons" ? isLoadingCoupons : isLoadingUsages;
  const data = tab === "coupons" ? coupons : usages;

  if (isLoading) return <LoadingState />;
  if (!data || data.length === 0) return <EmptyState message={`No ${tab} found`} />;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Coupons</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setTab("coupons")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              tab === "coupons"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-foreground hover:bg-accent/80"
            }`}
          >
            Coupons
          </button>
          <button
            onClick={() => setTab("usages")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              tab === "usages"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-foreground hover:bg-accent/80"
            }`}
          >
            Usages
          </button>
        </div>
      </div>

      {tab === "coupons" ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Code</th>
                <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Valid Until</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Active</th>
              </tr>
            </thead>
            <tbody>
              {(coupons || []).map((coupon) => (
                <tr
                  key={coupon.id}
                  className="border-b border-border hover:bg-accent/50 transition-colors"
                >
                  <td className="py-3 px-4 text-foreground">{coupon.id}</td>
                  <td className="py-3 px-4 text-foreground font-mono">{coupon.code}</td>
                  <td className="py-3 px-4 text-foreground">{coupon.user_email}</td>
                  <td className="py-3 px-4 text-foreground">${coupon.amount}</td>
                  <td className="py-3 px-4 text-foreground">
                    {new Date(coupon.valid_until).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${coupon.is_active ? "bg-emerald-500/20 text-emerald-400" : "bg-gray-500/20 text-gray-400"}`}>
                      {coupon.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Coupon Code</th>
                <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Used At</th>
              </tr>
            </thead>
            <tbody>
              {(usages || []).map((usage) => (
                <tr
                  key={usage.id}
                  className="border-b border-border hover:bg-accent/50 transition-colors"
                >
                  <td className="py-3 px-4 text-foreground">{usage.id}</td>
                  <td className="py-3 px-4 text-foreground font-mono">{usage.coupon_code}</td>
                  <td className="py-3 px-4 text-foreground">{usage.user_email}</td>
                  <td className="py-3 px-4 text-foreground">${usage.coupon_amount}</td>
                  <td className="py-3 px-4 text-foreground">
                    {new Date(usage.used_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

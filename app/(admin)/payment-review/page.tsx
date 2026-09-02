"use client";

import { useGetDonationPaymentsQuery, useGetRelistPaymentsQuery, useGetReturnPaymentsQuery } from "@/store/api/payment";
import { StatusBadge, LoadingState, EmptyState } from "@/components/Dashboard";
import { useState } from "react";

type Tab = "donation" | "relist" | "return";

export default function PaymentReviewPage() {
  const [tab, setTab] = useState<Tab>("donation");
  const { data: donations, isLoading: isLoadingDonations } = useGetDonationPaymentsQuery();
  const { data: relists, isLoading: isLoadingRelists } = useGetRelistPaymentsQuery();
  const { data: returns, isLoading: isLoadingReturns } = useGetReturnPaymentsQuery();

  const isLoading = tab === "donation" ? isLoadingDonations : tab === "relist" ? isLoadingRelists : isLoadingReturns;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Payment Review</h1>
        <div className="flex gap-2">
          {(["donation", "relist", "return"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                tab === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-accent text-foreground hover:bg-accent/80"
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <LoadingState />
      ) : tab === "donation" ? (
        !donations || donations.length === 0 ? (
          <EmptyState message="No donation payments found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Products</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Fee</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">QR Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Created</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((item) => (
                  <tr key={item.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 text-foreground">{item.id}</td>
                    <td className="py-3 px-4 text-foreground">{item.user_email}</td>
                    <td className="py-3 px-4 text-foreground">{item.product_count}</td>
                    <td className="py-3 px-4 text-foreground">${item.fee_total}</td>
                    <td className="py-3 px-4 text-foreground">${item.qr_amount}</td>
                    <td className="py-3 px-4"><StatusBadge status={item.status} /></td>
                    <td className="py-3 px-4 text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : tab === "relist" ? (
        !relists || relists.length === 0 ? (
          <EmptyState message="No relist payments found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Products</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Fee</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">QR Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Created</th>
                </tr>
              </thead>
              <tbody>
                {relists.map((item) => (
                  <tr key={item.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 text-foreground">{item.id}</td>
                    <td className="py-3 px-4 text-foreground">{item.user_email}</td>
                    <td className="py-3 px-4 text-foreground">{item.product_count}</td>
                    <td className="py-3 px-4 text-foreground">${item.fee_total}</td>
                    <td className="py-3 px-4 text-foreground">${item.qr_amount}</td>
                    <td className="py-3 px-4"><StatusBadge status={item.status} /></td>
                    <td className="py-3 px-4 text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : !returns || returns.length === 0 ? (
        <EmptyState message="No return payments found" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Products</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Fee</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Shipping</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Created</th>
              </tr>
            </thead>
            <tbody>
              {returns.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{item.id}</td>
                  <td className="py-3 px-4 text-foreground">{item.user_email}</td>
                  <td className="py-3 px-4 text-foreground">{item.product_count}</td>
                  <td className="py-3 px-4 text-foreground">${item.fee_total}</td>
                  <td className="py-3 px-4 text-foreground">{item.shipping_method_name}</td>
                  <td className="py-3 px-4"><StatusBadge status={item.status} /></td>
                  <td className="py-3 px-4 text-muted">{new Date(item.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

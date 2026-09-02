"use client";

import { useGetOrdersQuery } from "@/store/api/order";
import { StatusBadge, LoadingState, EmptyState } from "@/components/Dashboard";
import Link from "next/link";

export default function OrderListPage() {
  const { data: orders, isLoading } = useGetOrdersQuery();

  if (isLoading) return <LoadingState />;
  if (!orders || orders.length === 0) return <EmptyState message="No orders found" />;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Orders</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Buyer</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Amount</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Items</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Created</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border hover:bg-accent/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <Link href={`/order/${order.id}`} className="text-foreground hover:text-primary transition-colors">
                    #{order.id}
                  </Link>
                </td>
                <td className="py-3 px-4 text-foreground">{order.buyer_email}</td>
                <td className="py-3 px-4 text-foreground">${order.total_amount}</td>
                <td className="py-3 px-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="py-3 px-4 text-foreground">{order.item_count}</td>
                <td className="py-3 px-4 text-muted">
                  {new Date(order.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

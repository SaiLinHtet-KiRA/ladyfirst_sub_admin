"use client";

import { useGetMoneyContractPaymentsQuery } from "@/store/api/moneyContract";
import { StatusBadge, LoadingState, EmptyState } from "@/components/Dashboard";
import Link from "next/link";

export default function MoneyContractListPage() {
  const { data: payments, isLoading } = useGetMoneyContractPaymentsQuery();

  if (isLoading) return <LoadingState />;
  if (!payments || payments.length === 0) return <EmptyState message="No money contract payments found" />;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Money Contract Payments</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted">User</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Product</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Amount</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Created</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment.id}
                className="border-b border-border hover:bg-accent/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <Link href={`/money-contract/${payment.id}`} className="text-foreground hover:text-primary transition-colors">
                    #{payment.id}
                  </Link>
                </td>
                <td className="py-3 px-4 text-foreground">{payment.user_email}</td>
                <td className="py-3 px-4 text-foreground">{payment.product_title}</td>
                <td className="py-3 px-4 text-foreground">${payment.amount}</td>
                <td className="py-3 px-4">
                  <StatusBadge status={payment.status} />
                </td>
                <td className="py-3 px-4 text-muted">
                  {new Date(payment.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

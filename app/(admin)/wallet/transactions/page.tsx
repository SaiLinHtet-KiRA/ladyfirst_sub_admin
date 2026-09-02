"use client";

import { useGetWalletTransactionsQuery } from "@/store/api/wallet";
import { StatusBadge, LoadingState, EmptyState } from "@/components/Dashboard";
import Link from "next/link";

export default function TransactionListPage() {
  const { data: transactions, isLoading } = useGetWalletTransactionsQuery({});

  if (isLoading) return <LoadingState />;
  if (!transactions || transactions.length === 0) return <EmptyState message="No transactions found" />;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Wallet Transactions</h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Wallet</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Type</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Amount</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Created</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-border hover:bg-accent/50 transition-colors"
              >
                <td className="py-3 px-4">
                  <Link href={`/wallet/transactions/${tx.id}`} className="text-foreground hover:text-primary transition-colors">
                    #{tx.id}
                  </Link>
                </td>
                <td className="py-3 px-4 text-foreground">{tx.wallet_name}</td>
                <td className="py-3 px-4 text-foreground">{tx.tx_type}</td>
                <td className="py-3 px-4 text-foreground">
                  <span className={tx.sign === "+" ? "text-emerald-400" : "text-red-400"}>
                    {tx.sign}{tx.amount}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <StatusBadge status={tx.status} />
                </td>
                <td className="py-3 px-4 text-muted">
                  {new Date(tx.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

"use client";

import { useGetWalletsQuery } from "@/store/api/wallet";
import { LoadingState, EmptyState } from "@/components/Dashboard";
import Link from "next/link";

export default function WalletListPage() {
  const { data: wallets, isLoading } = useGetWalletsQuery();

  if (isLoading) return <LoadingState />;
  if (!wallets || wallets.length === 0) return <EmptyState message="No wallets found" />;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Wallets</h1>
        <Link
          href="/wallet/transactions"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          View Transactions
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Name</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Owner</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Balance</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Type</th>
            </tr>
          </thead>
          <tbody>
            {wallets.map((wallet) => (
              <tr
                key={wallet.id}
                className="border-b border-border hover:bg-accent/50 transition-colors"
              >
                <td className="py-3 px-4 text-foreground">{wallet.id}</td>
                <td className="py-3 px-4 text-foreground">{wallet.name}</td>
                <td className="py-3 px-4 text-foreground">{wallet.owner_email || "-"}</td>
                <td className="py-3 px-4 text-foreground">${wallet.balance}</td>
                <td className="py-3 px-4">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${wallet.is_system ? "bg-blue-500/20 text-blue-400" : "bg-emerald-500/20 text-emerald-400"}`}>
                    {wallet.is_system ? "System" : "User"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

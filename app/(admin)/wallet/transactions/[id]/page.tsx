"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetWalletTransactionQuery, useUpdateTransactionStatusMutation } from "@/store/api/wallet";
import { StatusBadge, LoadingState, EmptyState, ConfirmDialog, DetailField } from "@/components/Dashboard";
import { useState } from "react";

export default function TransactionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: transaction, isLoading } = useGetWalletTransactionQuery(Number(id));
  const [UpdateStatus, { isLoading: isUpdating }] = useUpdateTransactionStatusMutation();
  const [showDialog, setShowDialog] = useState(false);
  const [action, setAction] = useState<"approved" | "rejected">("approved");

  const handleAction = async () => {
    await UpdateStatus({ id: Number(id), status: action }).unwrap();
    setShowDialog(false);
  };

  const openDialog = (a: "approved" | "rejected") => {
    setAction(a);
    setShowDialog(true);
  };

  if (isLoading) return <LoadingState />;
  if (!transaction) return <EmptyState message="Transaction not found" />;

  const isPendingWithdraw = transaction.tx_type === "withdraw" && transaction.status === "pending";

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="p-1 hover:bg-accent rounded-lg transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-foreground">Transaction #{transaction.id}</h1>
        <StatusBadge status={transaction.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Transaction Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Wallet" value={transaction.wallet_name} />
            <DetailField label="Owner" value={transaction.wallet_owner_email} />
            <DetailField label="Type" value={transaction.tx_type} />
            <DetailField label="Amount" value={`${transaction.sign}${transaction.amount}`} />
            <DetailField label="Running Balance" value={transaction.running_balance} />
            <DetailField label="Reference" value={transaction.reference} />
          </div>
        </div>

        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Note" value={transaction.note} />
            <DetailField label="Idempotency Key" value={transaction.idempotency_key} />
            <DetailField label="Created" value={new Date(transaction.created_at).toLocaleString()} />
          </div>
        </div>
      </div>

      {isPendingWithdraw && (
        <div className="flex gap-3">
          <button
            onClick={() => openDialog("approved")}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
          >
            Approve Withdrawal
          </button>
          <button
            onClick={() => openDialog("rejected")}
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Reject Withdrawal
          </button>
        </div>
      )}

      <ConfirmDialog
        isOpen={showDialog}
        title={`${action === "approved" ? "Approve" : "Reject"} Withdrawal`}
        message={`Are you sure you want to ${action === "approved" ? "approve" : "reject"} this withdrawal? ${action === "rejected" ? "The amount will be credited back to the user's wallet." : ""}`}
        confirmLabel={action === "approved" ? "Approve" : "Reject"}
        onConfirm={handleAction}
        onCancel={() => setShowDialog(false)}
        isLoading={isUpdating}
      />
    </div>
  );
}

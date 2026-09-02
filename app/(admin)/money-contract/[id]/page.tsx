"use client";

import { useParams, useRouter } from "next/navigation";
import {
  useGetMoneyContractPaymentQuery,
  useApproveMoneyContractPaymentMutation,
  useRejectCreditMoneyContractPaymentMutation,
  useRejectInvalidMoneyContractPaymentMutation,
} from "@/store/api/moneyContract";
import { StatusBadge, LoadingState, EmptyState, ConfirmDialog, DetailField } from "@/components/Dashboard";
import { useState } from "react";
import Image from "next/image";

export default function MoneyContractDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: payment, isLoading } = useGetMoneyContractPaymentQuery(Number(id));
  const [Approve, { isLoading: isApproving }] = useApproveMoneyContractPaymentMutation();
  const [RejectCredit, { isLoading: isRejectingCredit }] = useRejectCreditMoneyContractPaymentMutation();
  const [RejectInvalid, { isLoading: isRejectingInvalid }] = useRejectInvalidMoneyContractPaymentMutation();

  const [showDialog, setShowDialog] = useState(false);
  const [action, setAction] = useState<"approve" | "reject-credit" | "reject-invalid">("approve");

  const handleAction = async () => {
    if (action === "approve") {
      await Approve(Number(id)).unwrap();
    } else if (action === "reject-credit") {
      await RejectCredit(Number(id)).unwrap();
    } else {
      await RejectInvalid(Number(id)).unwrap();
    }
    setShowDialog(false);
  };

  const openDialog = (a: "approve" | "reject-credit" | "reject-invalid") => {
    setAction(a);
    setShowDialog(true);
  };

  if (isLoading) return <LoadingState />;
  if (!payment) return <EmptyState message="Payment not found" />;

  const canAct = payment.status === "paid";

  const getActionMessage = () => {
    switch (action) {
      case "approve":
        return `Approve payment #${payment.id}? This will credit the user's wallet and start/join the contract.`;
      case "reject-credit":
        return `Reject and credit payment #${payment.id}? The amount will be credited to the user's wallet.`;
      case "reject-invalid":
        return `Reject payment #${payment.id} as invalid? No wallet credit will be given.`;
    }
  };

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
        <h1 className="text-lg font-semibold text-foreground">Payment #{payment.id}</h1>
        <StatusBadge status={payment.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Payment Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="User" value={payment.user_email} />
            <DetailField label="Product" value={payment.product_title} />
            <DetailField label="Amount" value={`$${payment.amount}`} />
            <DetailField label="Source" value={payment.payment_source} />
            <DetailField label="Ref1" value={payment.ref1} />
            <DetailField label="Auto" value={payment.is_auto ? "Yes" : "No"} />
          </div>
        </div>

        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Confirmed At" value={payment.confirmed_at ? new Date(payment.confirmed_at).toLocaleString() : "-"} />
            <DetailField label="Approved At" value={payment.approved_at ? new Date(payment.approved_at).toLocaleString() : "-"} />
            <DetailField label="Created" value={new Date(payment.created_at).toLocaleString()} />
          </div>
        </div>
      </div>

      {payment.slip_url && (
        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Slip</h2>
          <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden bg-background">
            <Image src={payment.slip_url} alt="Payment slip" fill className="object-contain" />
          </div>
        </div>
      )}

      {canAct && (
        <div className="flex gap-3">
          <button
            onClick={() => openDialog("approve")}
            className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
          >
            Approve
          </button>
          <button
            onClick={() => openDialog("reject-credit")}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg text-sm font-medium hover:bg-yellow-600 transition-colors"
          >
            Reject & Credit
          </button>
          <button
            onClick={() => openDialog("reject-invalid")}
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Reject Invalid
          </button>
        </div>
      )}

      <ConfirmDialog
        isOpen={showDialog}
        title={`${action === "approve" ? "Approve" : action === "reject-credit" ? "Reject & Credit" : "Reject Invalid"}`}
        message={getActionMessage()}
        confirmLabel={action === "approve" ? "Approve" : action === "reject-credit" ? "Reject & Credit" : "Reject Invalid"}
        onConfirm={handleAction}
        onCancel={() => setShowDialog(false)}
        isLoading={isApproving || isRejectingCredit || isRejectingInvalid}
      />
    </div>
  );
}

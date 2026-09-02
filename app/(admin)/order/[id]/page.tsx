"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetOrderQuery, useUpdateOrderStatusMutation, useAssignCourierMutation } from "@/store/api/order";
import { useGetUsersQuery } from "@/store/api/user";
import { StatusBadge, LoadingState, EmptyState, ConfirmDialog, DetailField } from "@/components/Dashboard";
import { useState } from "react";

const orderStatuses = [
  "pending",
  "out_for_delivery",
  "delivered",
  "no_complaints",
  "money_ready",
  "completed",
  "cancelled",
];

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: order, isLoading } = useGetOrderQuery(Number(id));
  const { data: users } = useGetUsersQuery();
  const [UpdateOrderStatus, { isLoading: isUpdating }] = useUpdateOrderStatusMutation();
  const [AssignCourier, { isLoading: isAssigning }] = useAssignCourierMutation();

  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [showCourierDialog, setShowCourierDialog] = useState(false);
  const [selectedCourier, setSelectedCourier] = useState("");

  const couriers = users?.filter((u) => u.is_courier) || [];

  const handleStatusUpdate = async () => {
    if (!selectedStatus) return;
    await UpdateOrderStatus({ id: Number(id), status: selectedStatus }).unwrap();
    setShowStatusDialog(false);
    setSelectedStatus("");
  };

  const handleCourierAssign = async () => {
    if (selectedCourier) {
      await AssignCourier({ id: Number(id), courier_id: Number(selectedCourier) }).unwrap();
    } else {
      await AssignCourier({ id: Number(id) }).unwrap();
    }
    setShowCourierDialog(false);
    setSelectedCourier("");
  };

  if (isLoading) return <LoadingState />;
  if (!order) return <EmptyState message="Order not found" />;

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
        <h1 className="text-lg font-semibold text-foreground">Order #{order.id}</h1>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Order Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Buyer" value={order.buyer_email} />
            <DetailField label="Total Amount" value={`$${order.total_amount}`} />
            <DetailField label="Payment Status" value={order.payment_status} />
            <DetailField label="Items" value={order.item_count} />
            <DetailField label="Created" value={new Date(order.created_at).toLocaleString()} />
            <DetailField label="Updated" value={new Date(order.updated_at).toLocaleString()} />
          </div>
        </div>

        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Shipping</h2>
          <DetailField label="Address" value={order.shipping_address_summary} />
          <DetailField label="Courier" value={order.assigned_courier_email || "Unassigned"} />
          <DetailField label="Courier Assigned At" value={order.courier_assigned_at ? new Date(order.courier_assigned_at).toLocaleString() : "-"} />
          {order.delivery_proof_image_url && (
            <DetailField label="Delivery Proof" value={<a href={order.delivery_proof_image_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">View Proof</a>} />
          )}
        </div>
      </div>

      <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
        <h2 className="text-sm font-semibold text-foreground">Items</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-medium text-muted">Product</th>
                <th className="text-left py-2 px-3 font-medium text-muted">Seller</th>
                <th className="text-left py-2 px-3 font-medium text-muted">Qty</th>
                <th className="text-left py-2 px-3 font-medium text-muted">Price</th>
                <th className="text-left py-2 px-3 font-medium text-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id} className="border-b border-border">
                  <td className="py-2 px-3 text-foreground">{item.product_title}</td>
                  <td className="py-2 px-3 text-foreground">{item.seller_email}</td>
                  <td className="py-2 px-3 text-foreground">{item.quantity}</td>
                  <td className="py-2 px-3 text-foreground">${item.price_at_purchase}</td>
                  <td className="py-2 px-3">
                    <div className="flex gap-1">
                      {item.is_delivered && <StatusBadge status="delivered" />}
                      {item.is_no_complaints && <StatusBadge status="no_complaints" />}
                      {item.is_money_ready && <StatusBadge status="money_ready" />}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setShowStatusDialog(true)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Update Status
        </button>
        <button
          onClick={() => setShowCourierDialog(true)}
          className="px-4 py-2 bg-accent text-foreground rounded-lg text-sm font-medium hover:bg-accent/80 transition-colors"
        >
          {order.assigned_courier ? "Change Courier" : "Assign Courier"}
        </button>
      </div>

      <ConfirmDialog
        isOpen={showStatusDialog}
        title="Update Order Status"
        message={`Change order #${order.id} status to "${selectedStatus.replace(/_/g, " ")}"?`}
        confirmLabel="Update Status"
        onConfirm={handleStatusUpdate}
        onCancel={() => { setShowStatusDialog(false); setSelectedStatus(""); }}
        isLoading={isUpdating}
      />

      <ConfirmDialog
        isOpen={showCourierDialog}
        title={order.assigned_courier ? "Change Courier" : "Assign Courier"}
        message={selectedCourier ? `Assign this courier to order #${order.id}?` : "Remove courier assignment?"}
        confirmLabel={selectedCourier ? "Assign" : "Unassign"}
        onConfirm={handleCourierAssign}
        onCancel={() => { setShowCourierDialog(false); setSelectedCourier(""); }}
        isLoading={isAssigning}
      />

      {showStatusDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowStatusDialog(false)} />
          <div className="relative bg-card border border-border rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-lg font-semibold text-foreground mb-4">Select Status</h3>
            <div className="space-y-2">
              {orderStatuses.map((status) => (
                <label key={status} className="flex items-center gap-2 p-2 rounded hover:bg-accent cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value={status}
                    checked={selectedStatus === status}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="text-primary"
                  />
                  <span className="text-sm text-foreground">{status.replace(/_/g, " ")}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {showCourierDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowCourierDialog(false)} />
          <div className="relative bg-card border border-border rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-lg font-semibold text-foreground mb-4">Select Courier</h3>
            <select
              value={selectedCourier}
              onChange={(e) => setSelectedCourier(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground"
            >
              <option value="">Unassign</option>
              {couriers.map((courier) => (
                <option key={courier.id} value={courier.id}>
                  {courier.username} ({courier.email})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

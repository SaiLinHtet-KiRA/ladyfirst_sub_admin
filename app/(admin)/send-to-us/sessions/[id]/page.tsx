"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetSendUsSessionQuery, useAssignPickupCourierMutation } from "@/store/api/sendToUs";
import { useGetUsersQuery } from "@/store/api/user";
import { StatusBadge, LoadingState, EmptyState, ConfirmDialog, DetailField } from "@/components/Dashboard";
import { useState } from "react";
import Image from "next/image";

export default function SendUsSessionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isLoading } = useGetSendUsSessionQuery(Number(id));
  const { data: users } = useGetUsersQuery();
  const [AssignCourier, { isLoading: isAssigning }] = useAssignPickupCourierMutation();

  const [showCourierDialog, setShowCourierDialog] = useState(false);
  const [selectedCourier, setSelectedCourier] = useState("");

  const couriers = users?.filter((u) => u.is_courier) || [];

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
  if (!session) return <EmptyState message="Session not found" />;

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
        <h1 className="text-lg font-semibold text-foreground">Session #{session.id}</h1>
        <StatusBadge status={session.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Session Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Order" value={`#${session.order_id}`} />
            <DetailField label="User" value={session.user_email} />
            <DetailField label="Package" value={session.package_name} />
            <DetailField label="Line ID" value={session.line_id} />
            <DetailField label="Phone" value={session.phone} />
            <DetailField label="Created" value={new Date(session.created_at).toLocaleString()} />
          </div>
        </div>

        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Pickup Info</h2>
          <div className="grid grid-cols-2 gap-4">
            <DetailField label="Pickup Date" value={session.pickup_date || "-"} />
            <DetailField label="Time Slot" value={session.pickup_time_slot || "-"} />
            <DetailField label="Address" value={session.address} />
            <DetailField label="Courier" value={session.pickup_assigned_courier_email || "Unassigned"} />
            <DetailField label="Courier Assigned At" value={session.pickup_courier_assigned_at ? new Date(session.pickup_courier_assigned_at).toLocaleString() : "-"} />
          </div>
        </div>
      </div>

      {session.photos && session.photos.length > 0 && (
        <div className="space-y-4 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold text-foreground">Photos</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {session.photos.map((photo) => (
              <div key={photo.id} className="relative aspect-square rounded-lg overflow-hidden bg-background">
                <Image src={photo.image} alt="" fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <button
          onClick={() => setShowCourierDialog(true)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          {session.pickup_assigned_courier ? "Change Courier" : "Assign Courier"}
        </button>
      </div>

      <ConfirmDialog
        isOpen={showCourierDialog}
        title={session.pickup_assigned_courier ? "Change Courier" : "Assign Courier"}
        message={selectedCourier ? `Assign this courier to session #${session.id}?` : "Remove courier assignment?"}
        confirmLabel={selectedCourier ? "Assign" : "Unassign"}
        onConfirm={handleCourierAssign}
        onCancel={() => { setShowCourierDialog(false); setSelectedCourier(""); }}
        isLoading={isAssigning}
      />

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

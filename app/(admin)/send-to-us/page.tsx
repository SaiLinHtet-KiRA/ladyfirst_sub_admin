"use client";

import { useGetSendUsPackagesQuery, useGetSendUsSessionsQuery, useGetPickupSchedulesQuery } from "@/store/api/sendToUs";
import { StatusBadge, LoadingState, EmptyState } from "@/components/Dashboard";
import { useState } from "react";
import Link from "next/link";

type Tab = "packages" | "sessions" | "pickups";

export default function SendToUsPage() {
  const [tab, setTab] = useState<Tab>("sessions");
  const { data: packages, isLoading: isLoadingPackages } = useGetSendUsPackagesQuery();
  const { data: sessions, isLoading: isLoadingSessions } = useGetSendUsSessionsQuery();
  const { data: pickups, isLoading: isLoadingPickups } = useGetPickupSchedulesQuery();

  const isLoading = tab === "packages" ? isLoadingPackages : tab === "sessions" ? isLoadingSessions : isLoadingPickups;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Send-To-Us</h1>
        <div className="flex gap-2">
          {(["packages", "sessions", "pickups"] as Tab[]).map((t) => (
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
      ) : tab === "packages" ? (
        !packages || packages.length === 0 ? (
          <EmptyState message="No packages found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Name</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Min Items</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Max Items</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Active</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4 text-foreground">{pkg.id}</td>
                    <td className="py-3 px-4 text-foreground">{pkg.name}</td>
                    <td className="py-3 px-4 text-foreground">{pkg.min_items}</td>
                    <td className="py-3 px-4 text-foreground">{pkg.max_items}</td>
                    <td className="py-3 px-4 text-foreground">${pkg.price}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${pkg.is_active ? "bg-emerald-500/20 text-emerald-400" : "bg-gray-500/20 text-gray-400"}`}>
                        {pkg.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : tab === "sessions" ? (
        !sessions || sessions.length === 0 ? (
          <EmptyState message="No sessions found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Order</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Package</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Pickup Date</th>
                  <th className="text-left py-3 px-4 font-medium text-muted">Courier</th>
                </tr>
              </thead>
              <tbody>
                {sessions.map((session) => (
                  <tr key={session.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                    <td className="py-3 px-4">
                      <Link href={`/send-to-us/sessions/${session.id}`} className="text-foreground hover:text-primary transition-colors">
                        #{session.id}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-foreground">#{session.order_id}</td>
                    <td className="py-3 px-4 text-foreground">{session.user_email}</td>
                    <td className="py-3 px-4 text-foreground">{session.package_name}</td>
                    <td className="py-3 px-4"><StatusBadge status={session.status} /></td>
                    <td className="py-3 px-4 text-foreground">{session.pickup_date || "-"}</td>
                    <td className="py-3 px-4 text-foreground">{session.pickup_assigned_courier_email || "Unassigned"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : !pickups || pickups.length === 0 ? (
        <EmptyState message="No pickup schedules found" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted">User</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Session</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Pickup Date</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Time Slot</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Phone</th>
                <th className="text-left py-3 px-4 font-medium text-muted">Address</th>
              </tr>
            </thead>
            <tbody>
              {pickups.map((pickup) => (
                <tr key={pickup.id} className="border-b border-border hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 text-foreground">{pickup.id}</td>
                  <td className="py-3 px-4 text-foreground">{pickup.user_email}</td>
                  <td className="py-3 px-4 text-foreground">#{pickup.session_order_id}</td>
                  <td className="py-3 px-4 text-foreground">{pickup.pickup_date}</td>
                  <td className="py-3 px-4 text-foreground">{pickup.pickup_time_slot}</td>
                  <td className="py-3 px-4 text-foreground">{pickup.phone}</td>
                  <td className="py-3 px-4 text-foreground">{pickup.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

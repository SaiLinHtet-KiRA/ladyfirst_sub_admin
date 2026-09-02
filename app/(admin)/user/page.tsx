"use client";

import { useGetUsersQuery } from "@/store/api/user";
import { StatusBadge, LoadingState, EmptyState } from "@/components/Dashboard";
import { useState } from "react";

export default function UserListPage() {
  const { data: users, isLoading } = useGetUsersQuery();
  const [filter, setFilter] = useState<"all" | "courier">("all");

  if (isLoading) return <LoadingState />;
  if (!users || users.length === 0) return <EmptyState message="No users found" />;

  const filteredUsers = filter === "courier" ? users.filter((u) => u.is_courier) : users;

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Users</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              filter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-foreground hover:bg-accent/80"
            }`}
          >
            All ({users.length})
          </button>
          <button
            onClick={() => setFilter("courier")}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              filter === "courier"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-foreground hover:bg-accent/80"
            }`}
          >
            Couriers ({users.filter((u) => u.is_courier).length})
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted">ID</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Username</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Email</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Role</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Sold</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Active</th>
              <th className="text-left py-3 px-4 font-medium text-muted">Phone</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b border-border hover:bg-accent/50 transition-colors"
              >
                <td className="py-3 px-4 text-foreground">{user.id}</td>
                <td className="py-3 px-4 text-foreground">{user.username}</td>
                <td className="py-3 px-4 text-foreground">{user.email}</td>
                <td className="py-3 px-4">
                  {user.is_courier ? (
                    <StatusBadge status="active" />
                  ) : (
                    <span className="text-xs text-muted">User</span>
                  )}
                </td>
                <td className="py-3 px-4 text-foreground">{user.sold_count_human}</td>
                <td className="py-3 px-4 text-foreground">{user.active_count_human}</td>
                <td className="py-3 px-4 text-foreground">{user.phone_number || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

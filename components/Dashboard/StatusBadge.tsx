"use client";

const colorMap: Record<string, string> = {
  active: "bg-emerald-500/20 text-emerald-400",
  sold: "bg-blue-500/20 text-blue-400",
  pending: "bg-yellow-500/20 text-yellow-400",
  expired: "bg-gray-500/20 text-gray-400",
  destroyed: "bg-red-500/20 text-red-400",
  donated: "bg-purple-500/20 text-purple-400",
  returned: "bg-orange-500/20 text-orange-400",
  bidding: "bg-cyan-500/20 text-cyan-400",
  completed: "bg-emerald-500/20 text-emerald-400",
  cancelled: "bg-red-500/20 text-red-400",
  out_for_delivery: "bg-blue-500/20 text-blue-400",
  delivered: "bg-green-500/20 text-green-400",
  no_complaints: "bg-emerald-500/20 text-emerald-400",
  money_ready: "bg-yellow-500/20 text-yellow-400",
  approved: "bg-emerald-500/20 text-emerald-400",
  rejected: "bg-red-500/20 text-red-400",
  paid: "bg-blue-500/20 text-blue-400",
  draft: "bg-gray-500/20 text-gray-400",
  scheduled: "bg-blue-500/20 text-blue-400",
  out_for_pickup: "bg-orange-500/20 text-orange-400",
  picked_up: "bg-emerald-500/20 text-emerald-400",
};

export default function StatusBadge({ status }: { status: string }) {
  const colors = colorMap[status] || "bg-gray-500/20 text-gray-400";
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors}`}>
      {status.replace(/_/g, " ")}
    </span>
  );
}

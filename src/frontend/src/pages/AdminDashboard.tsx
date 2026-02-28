import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { Order } from "../backend.d";
import { useActor } from "../hooks/useActor";

interface AdminDashboardProps {
  onBack: () => void;
  onToast: (type: "success" | "error" | "info", message: string) => void;
}

const BRANCHES = ["All", "Gorakhpur", "Prayagraj", "Lucknow", "Varanasi"];

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp / 1_000_000n);
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isToday(timestamp: bigint): boolean {
  const ms = Number(timestamp / 1_000_000n);
  const d = new Date(ms);
  const now = new Date();
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  );
}

export default function AdminDashboard({
  onBack,
  onToast,
}: AdminDashboardProps) {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();
  const [branchFilter, setBranchFilter] = useState("All");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Fetch all orders
  const { data: orders = [], isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["allOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllOrders();
    },
    enabled: !!actor && !isFetching,
  });

  // Fetch stats
  const { data: statsRaw } = useQuery<[bigint, bigint]>({
    queryKey: ["orderStats"],
    queryFn: async () => {
      if (!actor) return [0n, 0n] as [bigint, bigint];
      return actor.getOrderStats();
    },
    enabled: !!actor && !isFetching,
  });

  const totalOrders = statsRaw ? Number(statsRaw[0]) : orders.length;
  const totalRevenue = statsRaw
    ? Number(statsRaw[1]) / 100
    : orders.reduce((sum, o) => sum + Number(o.totalAmount) / 100, 0);
  const todayOrders = orders.filter((o) => isToday(o.timestamp)).length;

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (orderId: string) => {
      if (!actor) throw new Error("No actor");
      return actor.deleteOrder(orderId);
    },
    onSuccess: (_, orderId) => {
      queryClient.setQueryData<Order[]>(["allOrders"], (prev) =>
        (prev ?? []).filter((o) => o.orderId !== orderId),
      );
      onToast("success", "Order deleted successfully");
      setDeleteConfirm(null);
    },
    onError: () => {
      onToast("error", "Failed to delete order");
      setDeleteConfirm(null);
    },
  });

  const filteredOrders =
    branchFilter === "All"
      ? orders
      : orders.filter((o) => o.branch === branchFilter);

  const statCards = [
    {
      label: "Total Orders",
      value: totalOrders.toLocaleString("en-IN"),
      emoji: "📋",
      color: "var(--cafe-primary)",
    },
    {
      label: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`,
      emoji: "💰",
      color: "#2d5a27",
    },
    {
      label: "Today's Orders",
      value: todayOrders.toLocaleString("en-IN"),
      emoji: "📅",
      color: "var(--cafe-gold)",
    },
  ];

  return (
    <div
      className="min-h-screen pt-16"
      style={{ backgroundColor: "var(--cafe-bg)" }}
    >
      {/* Header */}
      <div
        className="border-b py-6 px-4 mb-8"
        style={{
          background:
            "linear-gradient(135deg, var(--cafe-secondary) 0%, var(--cafe-dark) 100%)",
          borderColor: "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1
              className="font-playfair text-3xl font-bold"
              style={{ color: "var(--cafe-gold)" }}
            >
              Admin Dashboard
            </h1>
            <p
              className="text-sm mt-1 opacity-70"
              style={{ color: "var(--cafe-cream)" }}
            >
              Manage orders and view sales analytics
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
            style={{
              backgroundColor: "rgba(215, 204, 200, 0.15)",
              color: "var(--cafe-cream)",
              border: "1px solid rgba(215, 204, 200, 0.3)",
            }}
          >
            ← Back to Store
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="card-cafe p-6 flex items-center gap-4"
            >
              <span className="text-4xl">{card.emoji}</span>
              <div>
                <p
                  className="font-bold text-2xl font-poppins"
                  style={{ color: card.color }}
                >
                  {card.value}
                </p>
                <p
                  className="text-xs font-semibold uppercase tracking-wide mt-0.5"
                  style={{ color: "var(--cafe-muted)" }}
                >
                  {card.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Branch filter tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {BRANCHES.map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => setBranchFilter(b)}
              className={`tab-btn ${branchFilter === b ? "active" : ""}`}
            >
              {b !== "All" && "📍 "}
              {b}
            </button>
          ))}
        </div>

        {/* Orders table */}
        <div className="card-cafe overflow-hidden">
          <div
            className="flex items-center justify-between px-5 py-4 border-b"
            style={{ borderColor: "var(--cafe-accent)" }}
          >
            <h2
              className="font-playfair text-xl font-bold"
              style={{ color: "var(--cafe-secondary)" }}
            >
              Orders
              {branchFilter !== "All" && (
                <span
                  className="ml-2 text-base font-normal"
                  style={{ color: "var(--cafe-muted)" }}
                >
                  — {branchFilter}
                </span>
              )}
            </h2>
            <span
              className="text-sm font-medium px-3 py-1 rounded-full"
              style={{
                backgroundColor: "var(--cafe-accent)",
                color: "var(--cafe-secondary)",
              }}
            >
              {filteredOrders.length} order
              {filteredOrders.length !== 1 ? "s" : ""}
            </span>
          </div>

          {ordersLoading ? (
            <div className="p-8 space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable skeleton list
                <div key={i} className="skeleton h-14 rounded-lg" />
              ))}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="py-16 text-center">
              <span className="text-5xl">📋</span>
              <p
                className="mt-4 font-playfair text-xl"
                style={{ color: "var(--cafe-muted)" }}
              >
                No orders found
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ backgroundColor: "var(--cafe-accent)" }}>
                    {[
                      "Order ID",
                      "Customer",
                      "Branch",
                      "Items",
                      "Total",
                      "Date",
                      "Action",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 font-semibold text-xs uppercase tracking-wide"
                        style={{ color: "var(--cafe-secondary)" }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, idx) => (
                    <tr
                      key={order.orderId}
                      className="border-t transition-colors hover:bg-black/[0.02]"
                      style={{
                        borderColor: "var(--cafe-accent)",
                        backgroundColor:
                          idx % 2 === 1
                            ? "rgba(215, 204, 200, 0.1)"
                            : "transparent",
                      }}
                    >
                      <td className="px-4 py-3">
                        <span
                          className="font-mono text-xs font-bold"
                          style={{ color: "var(--cafe-primary)" }}
                        >
                          #{order.orderId.slice(0, 8)}...
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p
                            className="font-medium"
                            style={{ color: "var(--cafe-secondary)" }}
                          >
                            {order.customerName}
                          </p>
                          <p
                            className="text-xs opacity-60 truncate max-w-[120px]"
                            style={{ color: "var(--cafe-muted)" }}
                          >
                            {order.email}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: "var(--cafe-accent)",
                            color: "var(--cafe-secondary)",
                          }}
                        >
                          📍 {order.branch}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="max-w-[160px]">
                          <p
                            className="text-xs leading-relaxed truncate"
                            style={{ color: "var(--cafe-muted)" }}
                          >
                            {order.itemNames.slice(0, 2).join(", ")}
                            {order.itemNames.length > 2 &&
                              ` +${order.itemNames.length - 2} more`}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="font-bold"
                          style={{ color: "var(--cafe-primary)" }}
                        >
                          ₹{(Number(order.totalAmount) / 100).toFixed(0)}
                        </span>
                      </td>
                      <td
                        className="px-4 py-3 text-xs"
                        style={{ color: "var(--cafe-muted)" }}
                      >
                        {formatDate(order.timestamp)}
                      </td>
                      <td className="px-4 py-3">
                        {deleteConfirm === order.orderId ? (
                          <div className="flex gap-2 items-center">
                            <button
                              type="button"
                              onClick={() =>
                                deleteMutation.mutate(order.orderId)
                              }
                              disabled={deleteMutation.isPending}
                              className="text-xs px-2.5 py-1.5 rounded-lg font-semibold text-white"
                              style={{ backgroundColor: "#dc2626" }}
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteConfirm(null)}
                              className="text-xs px-2.5 py-1.5 rounded-lg font-semibold"
                              style={{
                                backgroundColor: "var(--cafe-accent)",
                                color: "var(--cafe-secondary)",
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeleteConfirm(order.orderId)}
                            className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-all hover:opacity-90"
                            style={{
                              backgroundColor: "#fee2e2",
                              color: "#dc2626",
                            }}
                          >
                            🗑️ Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

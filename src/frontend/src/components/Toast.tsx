import { useEffect, useState } from "react";

export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

const ICONS: Record<ToastType, string> = {
  success: "✓",
  error: "✕",
  info: "ℹ",
};

function ToastItem({
  toast,
  onRemove,
}: {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3500);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const bgColor =
    toast.type === "success"
      ? "bg-[#2d5a27]"
      : toast.type === "error"
        ? "bg-[#7f1d1d]"
        : "bg-[#3E2723]";

  return (
    <div
      className={`toast ${bgColor} text-[#FFF8F0] ${exiting ? "animate-slide-out-right" : "animate-slide-in-right"}`}
      role="alert"
      aria-live="polite"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-sm font-bold shrink-0">
        {ICONS[toast.type]}
      </span>
      <span className="flex-1 text-sm font-medium leading-snug">
        {toast.message}
      </span>
      <button
        type="button"
        onClick={() => {
          setExiting(true);
          setTimeout(() => onRemove(toast.id), 300);
        }}
        className="shrink-0 opacity-70 hover:opacity-100 transition-opacity text-lg leading-none"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

export function ToastContainer({ toasts, onRemove }: ToastProps) {
  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 items-end"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onRemove={onRemove} />
      ))}
    </div>
  );
}

let toastCounter = 0;

export function createToast(type: ToastType, message: string): ToastMessage {
  return { id: `toast-${++toastCounter}`, type, message };
}

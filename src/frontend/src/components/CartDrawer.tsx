import { useState } from "react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
  onClearCart: () => void;
  onToast: (type: "success" | "error" | "info", message: string) => void;
}

const BRANCHES = [
  { value: "Gorakhpur", label: "Gorakhpur (Main)" },
  { value: "Prayagraj", label: "Prayagraj" },
  { value: "Lucknow", label: "Lucknow" },
  { value: "Varanasi", label: "Varanasi" },
];

const WHATSAPP_NUMBER = "917727070874";

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onRemove,
  onUpdateQty,
  onClearCart,
  onToast,
}: CartDrawerProps) {
  const [branch, setBranch] = useState("Gorakhpur");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleWhatsAppOrder = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      onToast("info", "Please enter your name and phone number");
      return;
    }

    // Build the WhatsApp message
    const itemLines = items
      .map(
        (item) =>
          `  • ${item.name} x${item.quantity} — ₹${(item.price * item.quantity).toFixed(0)}`,
      )
      .join("\n");

    const message = `Hello 8CueCafe! ☕\n*New Order* 🛍️\n\n*Customer Details:*\nName: ${customerName.trim()}\nPhone: ${customerPhone.trim()}\n\n*Order Items:*\n${itemLines}\n\n*Branch:* 📍 ${branch}\n*Total:* ₹${subtotal.toFixed(0)}\n\nPlease confirm my order! 🙏`;

    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`,
      "_blank",
    );

    onToast("success", "Redirecting to WhatsApp! 🎉");
    onClearCart();
    setCustomerName("");
    setCustomerPhone("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="cart-overlay"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
        aria-hidden="true"
      />

      {/* Drawer */}
      <dialog
        className="cart-drawer animate-slide-in-right border-0 p-0"
        aria-label="Shopping cart"
        open
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{
            borderColor: "var(--cafe-accent)",
            backgroundColor: "var(--cafe-secondary)",
            color: "var(--cafe-cream)",
          }}
        >
          <h2
            className="font-playfair text-xl font-bold"
            style={{ color: "var(--cafe-cream)" }}
          >
            🛒 Your Cart
            {items.length > 0 && (
              <span className="ml-2 text-sm font-normal opacity-80">
                ({items.length} item{items.length !== 1 ? "s" : ""})
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close cart"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 4l12 12M4 16L16 4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <span className="text-6xl mb-4">🛒</span>
              <p
                className="font-playfair text-xl font-semibold mb-2"
                style={{ color: "var(--cafe-secondary)" }}
              >
                Your cart is empty
              </p>
              <p className="text-sm" style={{ color: "var(--cafe-muted)" }}>
                Browse our menu and add your favorites
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 btn-primary text-sm"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ backgroundColor: "rgba(215, 204, 200, 0.3)" }}
              >
                <div className="flex-1 min-w-0">
                  <p
                    className="font-semibold text-sm truncate"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    {item.name}
                  </p>
                  <p
                    className="text-xs mt-0.5 font-medium"
                    style={{ color: "var(--cafe-primary)" }}
                  >
                    ₹{item.price.toFixed(0)} × {item.quantity} = ₹
                    {(item.price * item.quantity).toFixed(0)}
                  </p>
                </div>

                {/* Quantity controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      item.quantity <= 1
                        ? onRemove(item.id)
                        : onUpdateQty(item.id, item.quantity - 1)
                    }
                    className="h-7 w-7 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                    style={{
                      backgroundColor: "var(--cafe-accent)",
                      color: "var(--cafe-secondary)",
                    }}
                    aria-label="Decrease quantity"
                  >
                    {item.quantity <= 1 ? "🗑" : "−"}
                  </button>
                  <span
                    className="w-6 text-center text-sm font-bold"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                    className="h-7 w-7 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                    style={{
                      backgroundColor: "var(--cafe-primary)",
                      color: "white",
                    }}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="border-t px-5 py-4 space-y-4"
            style={{ borderColor: "var(--cafe-accent)" }}
          >
            {/* Branch selector */}
            <div>
              <label
                className="block text-xs font-semibold mb-1.5 uppercase tracking-wide"
                style={{ color: "var(--cafe-muted)" }}
                htmlFor="branch-select"
              >
                Select Branch
              </label>
              <select
                id="branch-select"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full px-3 py-2 rounded-lg text-sm font-medium border outline-none transition-all focus:ring-2"
                style={{
                  backgroundColor: "var(--cafe-cream)",
                  borderColor: "var(--cafe-accent)",
                  color: "var(--cafe-secondary)",
                }}
              >
                {BRANCHES.map((b) => (
                  <option key={b.value} value={b.value}>
                    📍 {b.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Customer details form */}
            <div className="space-y-3">
              <p
                className="text-xs font-semibold uppercase tracking-wide"
                style={{ color: "var(--cafe-muted)" }}
              >
                Your Details
              </p>
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-medium mb-1"
                  style={{ color: "var(--cafe-secondary)" }}
                >
                  Your Name *
                </label>
                <input
                  id="customer-name"
                  type="text"
                  placeholder="Enter your name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm border outline-none transition-all focus:ring-2"
                  style={{
                    backgroundColor: "var(--cafe-cream)",
                    borderColor: "var(--cafe-accent)",
                    color: "var(--cafe-secondary)",
                  }}
                  autoComplete="name"
                />
              </div>
              <div>
                <label
                  htmlFor="customer-phone"
                  className="block text-xs font-medium mb-1"
                  style={{ color: "var(--cafe-secondary)" }}
                >
                  Phone Number *
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg text-sm border outline-none transition-all focus:ring-2"
                  style={{
                    backgroundColor: "var(--cafe-cream)",
                    borderColor: "var(--cafe-accent)",
                    color: "var(--cafe-secondary)",
                  }}
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* Subtotal */}
            <div
              className="flex justify-between items-center py-3 border-t border-b"
              style={{ borderColor: "var(--cafe-accent)" }}
            >
              <span
                className="font-semibold text-sm"
                style={{ color: "var(--cafe-muted)" }}
              >
                Subtotal
              </span>
              <span
                className="font-bold text-xl font-poppins"
                style={{ color: "var(--cafe-primary)" }}
              >
                ₹{subtotal.toFixed(0)}
              </span>
            </div>

            {/* WhatsApp Order button */}
            <button
              type="button"
              onClick={handleWhatsAppOrder}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 text-base font-semibold rounded-xl transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "#25D366",
                color: "#fff",
                boxShadow: "0 4px 14px rgba(37, 211, 102, 0.4)",
              }}
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Order via WhatsApp
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

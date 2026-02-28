interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface PlacedOrder {
  orderId: string;
  customerName: string;
  branch: string;
  items: CartItem[];
  total: number;
  timestamp: Date;
}

interface InvoiceModalProps {
  order: PlacedOrder | null;
  onClose: () => void;
}

export default function InvoiceModal({ order, onClose }: InvoiceModalProps) {
  if (!order) return null;

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const handlePrint = () => {
    window.print();
  };

  return (
    <dialog
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 no-print border-0 m-0 max-w-none max-h-none w-full h-full"
      style={{
        backgroundColor: "rgba(26, 15, 10, 0.7)",
        backdropFilter: "blur(4px)",
      }}
      aria-label="Order invoice"
      open
    >
      <div
        className="invoice-container w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl shadow-cafe-xl animate-scale-in"
        style={{ backgroundColor: "var(--cafe-cream)" }}
      >
        {/* Modal Header */}
        <div
          className="flex items-center justify-between px-6 py-4 border-b no-print"
          style={{ borderColor: "var(--cafe-accent)" }}
        >
          <h2
            className="font-playfair text-xl font-bold"
            style={{ color: "var(--cafe-secondary)" }}
          >
            Order Invoice
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-cafe-accent/50 transition-colors"
            aria-label="Close invoice"
            style={{ color: "var(--cafe-muted)" }}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 4l12 12M4 16L16 4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Invoice Body */}
        <div className="px-6 py-6">
          {/* Success banner */}
          <div
            className="flex flex-col items-center text-center mb-6 py-4 rounded-xl"
            style={{ backgroundColor: "rgba(45, 90, 39, 0.08)" }}
          >
            <span className="text-4xl mb-2">✅</span>
            <h3
              className="font-playfair text-2xl font-bold"
              style={{ color: "#2d5a27" }}
            >
              Order Confirmed!
            </h3>
            <p className="text-sm mt-1" style={{ color: "var(--cafe-muted)" }}>
              Thank you for choosing 8CueCafe ☕
            </p>
          </div>

          {/* Cafe Logo & Name */}
          <div
            className="flex items-center gap-3 mb-6 pb-4 border-b"
            style={{ borderColor: "var(--cafe-accent)" }}
          >
            <img
              src="/assets/generated/cafe-logo-transparent.dim_400x400.png"
              alt="8CueCafe"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p
                className="font-playfair text-xl font-bold leading-tight"
                style={{ color: "var(--cafe-secondary)" }}
              >
                8CueCafe
              </p>
              <p className="text-xs" style={{ color: "var(--cafe-muted)" }}>
                📍 Gorakhpur, Uttar Pradesh, India
              </p>
            </div>
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
            <div>
              <p
                className="text-xs uppercase tracking-wide font-semibold mb-0.5"
                style={{ color: "var(--cafe-muted)" }}
              >
                Order ID
              </p>
              <p
                className="font-mono text-xs font-bold break-all"
                style={{ color: "var(--cafe-secondary)" }}
              >
                #{order.orderId}
              </p>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-wide font-semibold mb-0.5"
                style={{ color: "var(--cafe-muted)" }}
              >
                Date
              </p>
              <p
                className="font-medium text-xs"
                style={{ color: "var(--cafe-secondary)" }}
              >
                {formatDate(order.timestamp)}
              </p>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-wide font-semibold mb-0.5"
                style={{ color: "var(--cafe-muted)" }}
              >
                Customer
              </p>
              <p
                className="font-semibold"
                style={{ color: "var(--cafe-secondary)" }}
              >
                {order.customerName}
              </p>
            </div>
            <div>
              <p
                className="text-xs uppercase tracking-wide font-semibold mb-0.5"
                style={{ color: "var(--cafe-muted)" }}
              >
                Branch
              </p>
              <p
                className="font-semibold"
                style={{ color: "var(--cafe-secondary)" }}
              >
                📍 {order.branch}
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div
            className="rounded-xl overflow-hidden border mb-5"
            style={{ borderColor: "var(--cafe-accent)" }}
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: "var(--cafe-accent)" }}>
                  <th
                    className="text-left px-3 py-2 font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    Item
                  </th>
                  <th
                    className="text-center px-3 py-2 font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    Qty
                  </th>
                  <th
                    className="text-right px-3 py-2 font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    Price
                  </th>
                  <th
                    className="text-right px-3 py-2 font-semibold text-xs uppercase tracking-wide"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="border-t"
                    style={{
                      borderColor: "var(--cafe-accent)",
                      backgroundColor:
                        idx % 2 === 0
                          ? "transparent"
                          : "rgba(215, 204, 200, 0.15)",
                    }}
                  >
                    <td
                      className="px-3 py-2.5 font-medium"
                      style={{ color: "var(--cafe-text)" }}
                    >
                      {item.name}
                    </td>
                    <td
                      className="px-3 py-2.5 text-center"
                      style={{ color: "var(--cafe-muted)" }}
                    >
                      {item.quantity}
                    </td>
                    <td
                      className="px-3 py-2.5 text-right"
                      style={{ color: "var(--cafe-muted)" }}
                    >
                      ₹{item.price.toFixed(0)}
                    </td>
                    <td
                      className="px-3 py-2.5 text-right font-semibold"
                      style={{ color: "var(--cafe-primary)" }}
                    >
                      ₹{(item.price * item.quantity).toFixed(0)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr
                  className="border-t-2"
                  style={{
                    borderColor: "var(--cafe-primary)",
                    backgroundColor: "var(--cafe-accent)",
                  }}
                >
                  <td
                    colSpan={3}
                    className="px-3 py-3 font-bold text-right"
                    style={{ color: "var(--cafe-secondary)" }}
                  >
                    Total Amount
                  </td>
                  <td
                    className="px-3 py-3 text-right font-bold text-lg"
                    style={{ color: "var(--cafe-primary)" }}
                  >
                    ₹{order.total.toFixed(0)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Footer note */}
          <p
            className="text-center text-xs leading-relaxed mb-6"
            style={{ color: "var(--cafe-muted)" }}
          >
            Thank you for your order! Visit us again at{" "}
            <a
              href="mailto:hello@8cuecafe.com"
              style={{ color: "var(--cafe-primary)" }}
            >
              hello@8cuecafe.com
            </a>
          </p>

          {/* Action buttons */}
          <div className="flex gap-3 no-print">
            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm border-2 transition-all"
              style={{
                borderColor: "var(--cafe-primary)",
                color: "var(--cafe-primary)",
                backgroundColor: "transparent",
              }}
            >
              🖨️ Print Invoice
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-primary py-3 text-sm"
            >
              Done ✓
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

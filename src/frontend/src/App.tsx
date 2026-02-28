import { Toaster } from "@/components/ui/sonner";
import { useCallback, useState } from "react";
import { toast } from "sonner";

import CartDrawer from "./components/CartDrawer";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import HeroSection from "./components/HeroSection";
import MenuSection from "./components/MenuSection";
import Navbar from "./components/Navbar";
import StatsSection from "./components/StatsSection";
import TestimonialsSection from "./components/TestimonialsSection";

// ─── Types ────────────────────────────────────────────────
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

// ─── App ─────────────────────────────────────────────────
export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Toast helper using Sonner
  const showToast = useCallback(
    (type: "success" | "error" | "info", message: string) => {
      if (type === "success") toast.success(message);
      else if (type === "error") toast.error(message);
      else toast(message);
    },
    [],
  );

  // ─── Cart operations ─────────────────────────────────
  const addToCart = useCallback((item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`${item.name} added to cart! ☕`);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      {/* Sonner toast provider */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            fontFamily: "'Poppins', sans-serif",
            fontSize: "0.875rem",
          },
        }}
      />

      {/* Navbar — always visible */}
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      {/* Main content — always the storefront */}
      <main>
        <HeroSection />
        <MenuSection onAddToCart={addToCart} />
        <StatsSection />
        <TestimonialsSection />
        <GallerySection />
        <ContactSection onToast={showToast} />
        <Footer />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
        onClearCart={clearCart}
        onToast={showToast}
      />
    </>
  );
}

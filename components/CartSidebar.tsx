"use client";
import { useApp } from "@/lib/AppContext";
import Image from "next/image";

export function CartSidebar({ onClose }: { onClose: () => void }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, showToast } = useApp();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const items = [...cart];
    items.forEach((it) => removeFromCart(it.id, it.selectedColor, it.selectedSize));
    showToast("Order placed successfully!", "🎉");
    onClose();
  };

  return (
    <>
      <div onClick={onClose} className="fixed inset-0" style={{ background: "rgba(0,0,0,0.65)", zIndex: 8400, backdropFilter: "blur(3px)" }} />
      <div className="cart-sidebar">
        <div className="px-5 pt-5 pb-4 flex justify-between items-center" style={{ borderBottom: "1px solid var(--color-border-subtle)" }}>
          <div>
            <h3 className="font-extrabold text-lg" style={{ fontFamily: "var(--font-display)" }}>Shopping Cart</h3>
            <div className="text-xs mt-0.5" style={{ color: "var(--color-text-muted)" }}>{cart.length} item{cart.length === 1 ? "" : "s"}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ background: "rgba(255,255,255,0.08)", border: "none", cursor: "pointer", color: "var(--color-text)" }}>✕</button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 px-5" style={{ color: "var(--color-text-muted)" }}>
              <div className="text-[44px] mb-3.5">🛒</div>
              <div className="font-bold text-[17px] mb-1.5" style={{ fontFamily: "var(--font-display)" }}>Your cart is empty</div>
              <div className="text-sm">Add some items to get started</div>
            </div>
          ) : (
            <div className="flex flex-col gap-3.5">
              {cart.map((it) => {
                const key = `${it.id}-${it.selectedColor}-${it.selectedSize}`;
                return (
                  <div key={key} className="flex gap-3 rounded-[10px] p-3" style={{ background: "var(--color-card)", border: "1px solid var(--color-border-subtle)" }}>
                    <div className="w-[68px] h-[68px] rounded-lg overflow-hidden flex-shrink-0" style={{ background: "#141422" }}>
                      <Image src={it.image} alt={it.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold mb-0.5 truncate">{it.name}</div>
                      <div className="text-[11px] mb-2 flex items-center gap-1.5" style={{ color: "var(--color-text-muted)" }}>
                        {it.selectedSize && <span>Size: {it.selectedSize}</span>}
                        <span>Color: <span className="inline-block w-2.5 h-2.5 rounded-full align-middle" style={{ background: it.selectedColor, border: "1px solid rgba(255,255,255,0.2)" }} /></span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(it.id, it.selectedColor, it.selectedSize, it.quantity - 1)} className="w-6 h-6 rounded-md text-base flex items-center justify-center" style={{ border: "1px solid var(--color-border-mid)", background: "transparent", color: "var(--color-text)", cursor: "pointer" }}>−</button>
                          <span className="text-sm font-bold min-w-[18px] text-center">{it.quantity}</span>
                          <button onClick={() => updateQuantity(it.id, it.selectedColor, it.selectedSize, it.quantity + 1)} className="w-6 h-6 rounded-md text-base flex items-center justify-center" style={{ border: "1px solid var(--color-border-mid)", background: "transparent", color: "var(--color-text)", cursor: "pointer" }}>+</button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[15px]" style={{ color: "#00d4a8" }}>${(it.price * it.quantity).toFixed(0)}</span>
                          <button onClick={() => removeFromCart(it.id, it.selectedColor, it.selectedSize)} className="text-sm p-0.5" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)" }}>🗑</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-5 pt-4 pb-5" style={{ borderTop: "1px solid var(--color-border-subtle)" }}>
            <div className="flex flex-col gap-1.5 mb-4">
              {([["Subtotal", `$${cartTotal.toFixed(2)}`], ["Shipping", "Free"], ["Tax (8%)", `$${(cartTotal * 0.08).toFixed(2)}`]] as const).map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm" style={{ color: label === "Shipping" ? "#00d4a8" : "var(--color-text-dim)" }}>
                  <span style={{ color: "var(--color-text-dim)" }}>{label}</span>
                  <span>{val}</span>
                </div>
              ))}
              <div className="flex justify-between font-extrabold text-lg pt-2.5 mt-1" style={{ borderTop: "1px solid var(--color-border-subtle)" }}>
                <span>Total</span>
                <span style={{ color: "#00d4a8" }}>${(cartTotal * 1.08).toFixed(2)}</span>
              </div>
            </div>
            <button className="btn btn-shop w-full justify-center py-3.5 text-[15px]" onClick={handleCheckout}>
              Checkout — Pay Securely 🔒
            </button>
            <div className="text-[11px] text-center mt-2.5" style={{ color: "var(--color-text-muted)" }}>Free shipping · 30-day returns · 2-year warranty</div>
          </div>
        )}
      </div>
    </>
  );
}

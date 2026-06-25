import React from "react";
import { X, Trash2, ShieldCheck, ShoppingCart } from "lucide-react";
import { Product } from "../types";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  accentColor: string;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearCart,
  accentColor,
}: CartDrawerProps) {
  const total = items.reduce((sum, item) => {
    const rawPrice = parseFloat(item.product.price.replace(/[$,]/g, ""));
    return sum + rawPrice * item.quantity;
  }, 0);

  if (!isOpen) return null;

  return (
    // z-[55] keeps the drawer above the decorative accent frame bars (z-50),
    // and the panel is inset so it sits neatly inside the framed page area.
    <div data-lenis-prevent className="fixed inset-0 z-[55]">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer Body */}
      <div className="absolute top-4 md:top-6 lg:top-8 bottom-4 md:bottom-6 lg:bottom-8 right-4 md:right-6 lg:right-8 left-4 sm:left-auto w-auto sm:w-full max-w-md bg-zinc-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between animate-slide-left shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart style={{ color: accentColor }} size={20} />
            <span className="font-space font-bold uppercase tracking-wider text-white">Your Garage</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/50 hover:text-white">
            <X size={20} />
          </button>
        </div>

        {/* List of items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 select-none">
              <div className="w-16 h-16 rounded-full border border-dashed border-white/10 flex items-center justify-center text-white/20">
                <ShoppingCart size={32} />
              </div>
              <div>
                <p className="font-medium text-white/70">Garage is empty</p>
                <p className="text-xs text-white/40 mt-1">Select a high-performance engine to add to cart.</p>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:border-white/10 transition-all"
              >
                {/* Simulated build swatch */}
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xs shadow-inner"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.03)",
                    borderLeft: `4px solid ${item.product.accentColor}`,
                  }}
                >
                  {item.product.bgTextLeft}
                </div>

                {/* Details */}
                <div className="flex-1">
                  <h4 className="font-semibold text-sm text-white">{item.product.name}</h4>
                  <p className="text-xs text-white/50 mt-0.5">{item.product.subtitle}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs font-mono" style={{ color: item.product.accentColor }}>
                      {item.product.price}
                    </span>
                    <span className="text-xs text-white/40">Qty: {item.quantity}</span>
                  </div>
                </div>

                {/* Remove */}
                <button
                  onClick={() => onRemoveItem(item.product.id)}
                  className="p-1 hover:bg-rose-500/10 rounded text-white/30 hover:text-rose-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer info/total */}
        <div className="p-6 border-t border-white/5 bg-black space-y-4 select-none">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/50 font-mono">ESTIMATED CRATE TOTAL</span>
            <span className="font-space font-bold text-lg text-white">
              ${total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-white/40 p-3 rounded-lg bg-white/5 border border-white/10">
            <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
            <span>Includes luxury crating, customized validation plaque, and freight dispatch.</span>
          </div>

          <button
            disabled={items.length === 0}
            onClick={() => {
              alert(
                `🏁 SECURE CHECKOUT TRIGGERED!\n\nYour purchase order of ${items.length} high-performance motorcycle engine(s) has been cataloged.\nCrate total: $${total.toLocaleString()}\n\nOur custom dispatch agents will touch base with you shortly via secure courier.`
              );
              onClearCart();
              onClose();
            }}
            className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest text-black bg-white hover:bg-neutral-200 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed text-center focus:outline-none"
            style={{
              backgroundColor: items.length > 0 ? accentColor : "#333",
              color: items.length > 0 ? "#000" : "#777",
            }}
          >
            CONFIRM PURCHASE ORDER
          </button>
        </div>
      </div>
    </div>
  );
}

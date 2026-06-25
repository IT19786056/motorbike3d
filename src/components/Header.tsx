import React, { useState } from "react";
import { User, ShoppingBag, Menu, X } from "lucide-react";
import { Product } from "../types";

interface HeaderProps {
  currentProduct: Product;
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { name: "Products", targetHref: "#hero", key: "hero" },
  { name: "Anatomy", targetHref: "#anatomy", key: "anatomy" },
  { name: "Specifications", targetHref: "#specs", key: "specs" },
  { name: "Inquiry", targetHref: "#inquiry", key: "inquiry" },
];

export default function Header({ currentProduct, cartCount, onOpenCart, activeSection }: HeaderProps) {
  const accentColor = currentProduct.accentColor;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 md:top-6 lg:top-8 left-4 md:left-6 lg:left-8 right-4 md:right-6 lg:right-8 z-40 px-4 sm:px-5 md:px-12 pt-7 md:pt-8 pb-5 md:pb-6 flex items-center justify-between gap-2 bg-black/40 backdrop-blur-md rounded-t-[20px] md:rounded-t-[32px] border-b border-white/[0.03]">
      {/* Logo Group */}
      <div className="flex items-center gap-2 sm:gap-3 select-none min-w-0">
        {/* Artistic minimalist piston cylinder icon from design theme */}
        <div className="w-8 h-8 shrink-0 rounded-full border-2 border-white flex flex-col justify-center items-center gap-1">
          <div className="w-4 h-[2px] bg-white"></div>
          <div className="w-4 h-[2px] bg-white"></div>
          <div className="w-4 h-[2px] bg-white"></div>
        </div>
        <span className="font-bold text-base sm:text-lg tracking-wider sm:tracking-widest text-white truncate">TWIN CYCLES</span>
      </div>

      {/* Navigation (Centered) - Small Caps, regular weight, transitioning to active product's accent color */}
      <nav className="hidden md:flex items-center gap-10 select-none">
        {NAV_LINKS.map((link) => {
          const active = activeSection === link.key;
          return (
            <a
              key={link.name}
              href={link.targetHref}
              className="relative font-sans text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 py-1"
              style={{ color: active ? accentColor : "rgba(255, 255, 255, 0.6)" }}
            >
              {link.name}
              {active && (
                <span
                  className="absolute bottom-0 left-0 w-full h-[2px] rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </a>
          );
        })}
      </nav>

      {/* Action Bar (Right side) */}
      <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">
        {/* Living Indicator */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
          <span className="font-mono text-[9px] text-white/60 uppercase tracking-widest">SERVER FEED: ACTIVE</span>
        </div>

        {/* User Button (hidden on the most cramped phones so cart + menu always fit) */}
        <button className="hidden min-[420px]:block text-white/70 hover:text-white transition-transform duration-300 hover:scale-110 p-2 relative group">
          <User size={18} />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Cart Trigger */}
        <button
          id="cart-button"
          onClick={onOpenCart}
          className="text-white/70 hover:text-white transition-all duration-300 hover:scale-110 p-2 relative group"
        >
          <ShoppingBag size={18} />
          {cartCount > 0 && (
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-white animate-bounce"
              style={{ backgroundColor: accentColor }}
            >
              {cartCount}
            </span>
          )}
        </button>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-white/80 hover:text-white transition-colors p-2 -mr-2"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown navigation */}
      {menuOpen && (
        <nav className="md:hidden absolute top-full left-0 right-0 mt-2 mx-1 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 p-3 flex flex-col shadow-2xl animate-fade-in">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.key;
            return (
              <a
                key={link.name}
                href={link.targetHref}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 rounded-xl font-sans text-[12px] font-medium tracking-[0.2em] uppercase transition-colors hover:bg-white/5"
                style={{ color: active ? accentColor : "rgba(255,255,255,0.7)" }}
              >
                {link.name}
                {active && <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Play, Server, Layers, Cpu, Compass } from "lucide-react";
import { Product } from "../types";

interface HeroSectionProps {
  product: Product;
  productIndex: number;
  totalProducts: number;
  onPrevProduct: () => void;
  onNextProduct: () => void;
  onAddToCart: () => void;
  onOpenVideo: () => void;
  scrollProgress: number; // 0 to 1
  canvasElement: React.ReactNode;
}

export default function HeroSection({
  product,
  productIndex,
  totalProducts,
  onPrevProduct,
  onNextProduct,
  onAddToCart,
  onOpenVideo,
  scrollProgress,
  canvasElement,
}: HeroSectionProps) {
  // Parallax calculations for the background typography based on scrollProgress
  const bgTextYOffset = scrollProgress * -180;
  const overlayOpacity = Math.max(1 - scrollProgress * 1.8, 0);

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex flex-col justify-between overflow-hidden"
      style={{ opacity: overlayOpacity }}
    >
      {/* Background layers. Desktop keeps the opaque radial vignette (the engine
          floats in front on lg+). On mobile the section is transparent so the
          engine — rendered BEHIND the hero on small screens — shows through as a
          backdrop, with a dim scrim to keep overlaid text legible. */}
      <div aria-hidden className="absolute inset-0 hidden lg:block vignette-backdrop pointer-events-none" />
      <div aria-hidden className="absolute inset-0 lg:hidden bg-black/45 pointer-events-none" />

      {/* 1. THE MASSIVE BACKGROUND ENVIRONMENTAL TYPOGRAPHY (PARALLAX ENHANCED) */}
      <div
        className="absolute inset-x-0 inset-y-0 flex items-center justify-center pointer-events-none z-0"
        style={{
          transform: `translateY(${bgTextYOffset}px)`,
          transition: "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      >
        <div className="flex items-center gap-x-24 md:gap-x-40 opacity-20">
          <h1
            className="text-[28vw] font-black tracking-tighter leading-none text-[#707070]"
            style={{ fontFamily: "'Arial Black', Gadget, sans-serif" }}
          >
            {product.bgTextLeft}
          </h1>
          {/* Spacing aligns exactly with center product */}
          <h1
            className="text-[28vw] font-black tracking-tighter leading-none text-[#707070]"
            style={{ fontFamily: "'Arial Black', Gadget, sans-serif" }}
          >
            {product.bgTextRight}
          </h1>
        </div>
      </div>

      {/* Scrolling Hint (Static Visual Element) */}
      <div className="absolute left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-12 select-none pointer-events-none z-20">
        <div className="h-32 w-[1px]" style={{ backgroundImage: `linear-gradient(to bottom, ${product.accentColor}, transparent)` }}></div>
        <span className="text-[9px] tracking-[0.3em] font-bold text-white/30 rotate-180 font-sans" style={{ writingMode: "vertical-rl" }}>SCROLL TO EXPLODE ENGINE</span>
      </div>

      {/* 2. THE 3D PRODUCT CANVAS VIEWPORT */}
      <div className="absolute inset-0 z-10 w-full h-full flex items-center justify-center">
        <div className="relative w-full max-w-[950px] aspect-square flex items-center justify-center">
          {canvasElement}
        </div>
      </div>

      {/* 3. FLAGGED DYNAMIC STATS (LEFT COLUMN) */}
      <div className="absolute left-5 sm:left-10 md:left-24 top-28 sm:top-1/3 z-20 flex flex-col space-y-6 select-none pointer-events-none md:pointer-events-auto">
        {/* Subtitle / Model Code */}
        <div className="space-y-1">
          <p className="font-mono text-[9px] tracking-[0.3em] uppercase opacity-40">CHASSIS CORE MODULE</p>
          <h2 className="font-sans font-extrabold text-2xl tracking-wider text-white">
            {product.name}
          </h2>
          <p className="font-sans text-xs tracking-wider opacity-60 text-white/80">
            {product.subtitle}
          </p>
        </div>

        {/* Quick technical indicators */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-white/5 max-w-[200px]">
          <div>
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block">HP OUTPUT</span>
            <span className="font-sans font-bold text-sm text-neutral-200">{product.hp} BHP</span>
          </div>
          <div>
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block">RAW TORQUE</span>
            <span className="font-sans font-bold text-sm text-neutral-200">{product.torque} lb-ft</span>
          </div>
          <div>
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block">CAPACITY</span>
            <span className="font-sans font-bold text-sm text-neutral-200">{product.displacement}</span>
          </div>
          <div>
            <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block">COOLING</span>
            <span className="font-sans font-bold text-xs text-neutral-200 uppercase tracking-wide">{product.cooling}</span>
          </div>
        </div>

        {/* Scrolling Action Cue */}
        <div className="pt-6 hidden sm:flex items-center gap-2">
          <Layers className="animate-pulse" style={{ color: product.accentColor }} size={14} />
          <span className="font-mono text-[9px] text-white/40 tracking-[0.2em] uppercase">SCROLL FOR EXPLODED ANATOMY</span>
        </div>
      </div>

      {/* 4. CHRONO PAGINATION (RIGHT COLUMN) */}
      <div className="absolute right-12 top-1/3 z-20 hidden md:flex flex-col items-center space-y-8 select-none">
        <span className="font-mono text-xs font-bold tracking-widest text-neutral-400">
          0{productIndex + 1} <span className="opacity-30">/</span> 0{totalProducts}
        </span>
        <div className="flex flex-col space-y-4">
          {Array.from({ length: totalProducts }).map((_, i) => (
            <div
              key={i}
              className="w-1 transition-all duration-500 rounded-full"
              style={{
                height: i === productIndex ? "32px" : "8px",
                backgroundColor: i === productIndex ? product.accentColor : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </div>

      {/* 5. BUILD PROCESS VIDEO LINK (FLOATING MIDDLE) */}
      <div className="absolute left-1/2 top-1/4 -translate-x-1/2 z-20 flex justify-center pointer-events-auto">
        {/* Hover Play UI from theme specifications */}
        <div
          onClick={onOpenVideo}
          className="flex flex-col items-center gap-2 group cursor-pointer select-none"
        >
          <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:border-white transition-all bg-black/40">
            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
          </div>
          <span className="text-[9px] tracking-[0.3em] font-bold text-white/40 group-hover:text-white uppercase font-sans">
            BUILD PROCESS VIDEO
          </span>
        </div>
      </div>

      {/* 6. CORNER ANCHORED FOOTER AREA */}
      <div className="w-full px-5 sm:px-8 md:px-12 pb-10 md:pb-12 flex flex-col md:flex-row items-center justify-between gap-6 z-20 mt-auto bg-gradient-to-t from-black via-black/40 to-transparent pt-12">
        {/* Left: Price Display */}
        <div className="flex flex-col text-left w-full md:w-auto">
          <span className="text-[10px] tracking-[0.2em] font-semibold text-white/40 mb-1 uppercase font-sans">RETAIL PRICE</span>
          <span className="text-4xl font-medium text-[#FF5722]" style={{ color: product.accentColor }}>{product.price}</span>
        </div>

        {/* Center: CTA Button */}
        <div className="w-full md:w-auto text-center flex justify-center mb-2">
          <button
            onClick={onAddToCart}
            className="bg-[#FF5722] hover:bg-[#ff7043] transition-colors text-white px-14 py-4 rounded-full text-[12px] font-black tracking-[0.4em] shadow-[0_10px_30px_rgba(255,87,34,0.3)] cursor-pointer select-none transition-all duration-300 active:scale-97"
            style={{
              backgroundColor: product.accentColor,
              boxShadow: `0 10px 30px rgba(255,87,34,0.3)`,
            }}
          >
            ADD TO CART
          </button>
        </div>

        {/* Right: Carousel Controls & Navigation */}
        <div className="flex flex-col items-end justify-end w-full md:w-auto select-none mt-4 md:mt-0">
          <div className="flex gap-6 items-center mb-4">
            <span className="text-[11px] tracking-[0.2em] font-bold text-[#FF5722]" style={{ color: product.accentColor }}>
              0{productIndex + 1}
            </span>
            <div className="w-12 h-[1px] bg-white/20"></div>
            <span className="text-[11px] tracking-[0.2em] font-bold text-white/40">
              0{totalProducts}
            </span>
          </div>
          <div className="flex gap-4">
            <div
              onClick={onPrevProduct}
              className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black cursor-pointer transition-all text-white/80"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
            </div>
            <div
              onClick={onNextProduct}
              className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black cursor-pointer transition-all text-white/80"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

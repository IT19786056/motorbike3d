import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Header from "./components/Header.tsx";
import HeroSection from "./components/HeroSection.tsx";
import AnatomySection from "./components/AnatomySection.tsx";
import SpecsSection from "./components/SpecsSection.tsx";
import InquirySection from "./components/InquirySection.tsx";
import ThreeEngine, { EnginePhase } from "./components/ThreeEngine.tsx";
import VideoModal from "./components/VideoModal.tsx";
import CartDrawer from "./components/CartDrawer.tsx";
import { PRODUCTS } from "./data.ts";
import { Product } from "./types.ts";
import BlueprintModal from "./components/BlueprintModal.tsx";

gsap.registerPlugin(ScrollTrigger);

interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // GSAP-driven engine choreography (mutated on scroll, read inside the R3F loop
  // so scrolling never triggers React re-renders).
  const phaseRef = useRef<EnginePhase>({ head: 0, piston: 0 });
  const engineOuterRef = useRef<HTMLDivElement>(null);
  const engineInnerRef = useRef<HTMLDivElement>(null);

  // "Add to cart" crate-fly animation
  const crateRef = useRef<HTMLDivElement>(null);
  const engineFxRef = useRef<HTMLDivElement>(null); // separate layer so the cart anim doesn't fight the scroll layer
  const flyingRef = useRef(false);
  
  // Real-time dimensional states for smooth scrolling
  const [scrollY, setScrollY] = useState(typeof window !== "undefined" ? window.scrollY : 0);
  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  const [windowHeight, setWindowHeight] = useState(typeof window !== "undefined" ? window.innerHeight : 800);

  // Cart and Modal states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false);

  const currentProduct = PRODUCTS[currentIdx];

  // Mouse move handler for Parallax 3D effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Lenis smooth scroll. We drive it off the GSAP ticker (instead of its own rAF)
  // so the scroll-scrubbed engine choreography stays perfectly in sync, and feed
  // every Lenis scroll into ScrollTrigger.update. Disabled for reduced-motion users.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true, // smooth-scroll the header's #section nav links
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Scroll listener for calculating exploded scroll trigger and section indices
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentInnerHeight = window.innerHeight;

      setScrollY(currentScrollY);

      // Map scroll progress for the hero parallax / fade (kept lightweight)
      const progress = Math.min(Math.max(currentScrollY / (currentInnerHeight * 0.95), 0), 1);
      setScrollProgress(progress);

      // Section categorization for the header nav highlight
      if (currentScrollY < currentInnerHeight * 0.6) {
        setActiveSection("hero");
      } else if (currentScrollY < currentInnerHeight * 2.4) {
        setActiveSection("anatomy");
      } else if (currentScrollY < currentInnerHeight * 3.4) {
        setActiveSection("specs");
      } else {
        setActiveSection("inquiry");
      }
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    
    // Trigger once on mount
    handleScroll();
    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Carousel product change handlers
  const handleNextProduct = () => {
    setCurrentIdx((prev) => (prev + 1) % PRODUCTS.length);
  };

  const handlePrevProduct = () => {
    setCurrentIdx((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);
  };

  const handleChangeProductById = (id: string) => {
    const targetIdx = PRODUCTS.findIndex((p) => p.id === id);
    if (targetIdx !== -1) {
      setCurrentIdx(targetIdx);
    }
  };

  // Cart operations
  const commitAddToCart = () => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === currentProduct.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === currentProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product: currentProduct, quantity: 1 }];
    });
  };

  // Pack the live engine into a crate, fly it to the cart, open the drawer,
  // then raise a fresh engine up from the bottom.
  const handleAddToCart = () => {
    if (flyingRef.current) return;

    const crate = crateRef.current;
    const engine = engineOuterRef.current;
    const fx = engineFxRef.current;
    const cartBtn = document.getElementById("cart-button");

    // Graceful fallback if the animation targets aren't available
    if (!crate || !engine || !fx || !cartBtn) {
      commitAddToCart();
      setIsCartOpen(true);
      return;
    }

    flyingRef.current = true;

    const eRect = engine.getBoundingClientRect();
    const cRect = cartBtn.getBoundingClientRect();
    const startX = eRect.left + eRect.width / 2;
    const startY = eRect.top + eRect.height / 2;
    const dx = cRect.left + cRect.width / 2 - startX;
    const dy = cRect.top + cRect.height / 2 - startY;

    // Anchor the crate (centred) over the engine
    gsap.set(crate, {
      display: "block",
      left: startX,
      top: startY,
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 0,
      scale: 1.15,
      rotation: -6,
      opacity: 0,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(crate, { display: "none" });
        flyingRef.current = false;
      },
    });

    // 1) PACKAGE — crate materialises around the engine; the engine sinks into it
    tl.to(crate, { opacity: 1, scale: 1, rotation: 0, duration: 0.45, ease: "power3.out" }, 0);
    tl.to(fx, { scale: 0.1, y: 60, opacity: 0, duration: 0.4, ease: "power2.in" }, 0.08);
    // seal it shut with a little thunk
    tl.to(crate, { rotation: 2.5, duration: 0.07, repeat: 3, yoyo: true, ease: "sine.inOut" });
    tl.to(crate, { rotation: 0, duration: 0.08 });

    // 2) FLY — smooth arc into the cart button
    tl.addLabel("fly", "+=0.04");
    tl.to(crate, { x: dx, duration: 0.95, ease: "power1.in" }, "fly");
    tl.to(
      crate,
      {
        keyframes: [
          { y: dy * 0.25 - 170, duration: 0.42, ease: "power2.out" },
          { y: dy, duration: 0.53, ease: "power2.in" },
        ],
      },
      "fly"
    );
    tl.to(crate, { scale: 0.05, rotation: 40, duration: 0.95, ease: "power2.in" }, "fly");
    tl.to(crate, { opacity: 0, duration: 0.22, ease: "power1.in" }, "fly+=0.73");

    // 3) LAND — register the item, bump the cart icon
    tl.add(() => {
      commitAddToCart();
      gsap.fromTo(
        cartBtn,
        { scale: 1 },
        { scale: 1.4, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", clearProps: "transform" }
      );
    }, "fly+=0.9");

    // 4) RESTOCK — a fresh engine rises up from the bottom into place
    tl.set(fx, { scale: 1, opacity: 0, y: 0, yPercent: 55 }, "fly+=0.95");
    tl.to(fx, { yPercent: 0, opacity: 1, duration: 0.85, ease: "power3.out" }, "fly+=1.0");

    // open the cart drawer as the new engine settles in
    tl.add(() => setIsCartOpen(true), "fly+=1.05");
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // Below lg the side-column layout collapses, so the engine becomes a
  // non-interactive hero backdrop instead of a pinned centrepiece.
  const isMobile = windowWidth < 1024;

  // Progress mapped to the Anatomy section's on-screen reading window so its
  // component callouts cycle as the visitor scrolls past it.
  const anatomyProgress = Math.min(
    Math.max((scrollY - windowHeight * 0.9) / (windowHeight * 1.6), 0),
    1
  );

  // GSAP ScrollTrigger: smoothly scrubs the staged engine animation and slides
  // the 3D scene away. The exit is tied to the actual #specs element so the
  // engine can never overlap the specs content (the previously reported bug).
  useLayoutEffect(() => {
    const inner = engineInnerRef.current;
    const outer = engineOuterRef.current;
    if (!inner || !outer) return;

    // reset state so a breakpoint switch / remount starts clean
    phaseRef.current.head = 0;
    phaseRef.current.piston = 0;

    const ctx = gsap.context(() => {
      gsap.set(inner, { opacity: 1, yPercent: 0 });

      if (isMobile) {
        // Engine lives in the hero on small screens: open + reveal, then slide
        // it away before the stacked content scrolls up over it.
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.5 },
        });
        tl.to(phaseRef.current, { head: 1, ease: "none", duration: 0.4 }, 0)
          .to(phaseRef.current, { piston: 1, ease: "none", duration: 0.35 }, 0.4)
          .to(inner, { opacity: 0, yPercent: -22, ease: "power2.in", duration: 0.25 }, 0.75);
      } else {
        // Phase 1 — heads open across the hero scroll (Hero -> 2nd page)
        gsap.to(phaseRef.current, {
          head: 1,
          ease: "none",
          scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.6 },
        });
        // Phase 2 — barrels lift / pistons reveal across the anatomy scroll (2nd -> 3rd)
        gsap.to(phaseRef.current, {
          piston: 1,
          ease: "none",
          scrollTrigger: { trigger: "#anatomy", start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        // Exit — fade + lift the engine before #specs reaches the viewport centre
        gsap.to(inner, {
          opacity: 0,
          yPercent: -45,
          ease: "power2.in",
          scrollTrigger: { trigger: "#specs", start: "top bottom", end: "top center", scrub: 0.6 },
        });
      }
    });

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => {
      clearTimeout(refresh);
      ctx.revert();
    };
  }, [isMobile]);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black">
      {/* 1. PERSISTENT GLOBAL HEADER */}
      <Header
        currentProduct={currentProduct}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        activeSection={activeSection}
      />

      {/* 2. THE PERSISTENT / FLOATING CENTRAL 3D Canvas ENGINE SCENE
            (purely a visual layer — pointer-events disabled so all page UI
            beneath it stays clickable; it still reacts to the mouse via parallax) */}
      <div
        ref={engineOuterRef}
        className="fixed left-1/2 -translate-x-1/2 top-0 w-full max-w-[1000px] h-[70vh] sm:h-[80vh] lg:h-[92vh] flex items-center justify-center z-10 lg:z-30 pointer-events-none"
      >
        <div ref={engineInnerRef} className="w-full h-full flex items-center justify-center">
          <div ref={engineFxRef} className="w-full h-full flex items-center justify-center">
            <ThreeEngine
              product={currentProduct}
              phaseRef={phaseRef}
              isHovered={false}
              mousePosition={mousePosition}
              mobile={isMobile}
            />
          </div>
        </div>
      </div>

      {/* 3. STRUCTURAL SECTIONS ARRAY */}
      <main className="relative z-20">
        {/* Section A: Hero Showcase Landing */}
        <HeroSection
          product={currentProduct}
          productIndex={currentIdx}
          totalProducts={PRODUCTS.length}
          onPrevProduct={handlePrevProduct}
          onNextProduct={handleNextProduct}
          onAddToCart={handleAddToCart}
          onOpenVideo={() => setIsVideoOpen(true)}
          scrollProgress={scrollProgress}
          canvasElement={null} // canvas is render-layered floating on top for seamless overflow
        />

        {/* Section B: Exploded Blueprint anatomy */}
        <AnatomySection
          product={currentProduct}
          scrollProgress={anatomyProgress}
          onOpenBlueprint={() => setIsBlueprintOpen(true)}
        />

        {/* Section C: Dyno dynamometer Charts and specs */}
        <SpecsSection product={currentProduct} />

        {/* Section D: Customized Inquiry commission Form */}
        <InquirySection product={currentProduct} onChangeProduct={handleChangeProductById} />
      </main>

      {/* 4. IMMERSIVE COMPONENT OVERLAY SYSTEM */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        accentColor={currentProduct.accentColor}
      />

      <BlueprintModal
        isOpen={isBlueprintOpen}
        onClose={() => setIsBlueprintOpen(false)}
        product={currentProduct}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        accentColor={currentProduct.accentColor}
      />

      {/* FLYING SHIPPING CRATE (driven by GSAP on Add to Cart) */}
      <div
        ref={crateRef}
        className="fixed z-[60] pointer-events-none will-change-transform"
        style={{ display: "none", left: 0, top: 0, width: 240, height: 240 }}
      >
        <div
          className="relative w-full h-full rounded-md shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
          style={{
            background:
              "repeating-linear-gradient(180deg,#a9743f 0px,#a9743f 24px,#80511f 25px,#946233 27px,#a9743f 29px)",
            border: "7px solid #5c3a1a",
            boxSizing: "border-box",
          }}
        >
          {/* Diagonal cross bracing */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(45deg,transparent 45%,#5c3a1a 46%,#5c3a1a 54%,transparent 55%),linear-gradient(-45deg,transparent 45%,#5c3a1a 46%,#5c3a1a 54%,transparent 55%)",
              opacity: 0.85,
            }}
          />

          {/* Corner metal brackets */}
          {["top-1 left-1", "top-1 right-1", "bottom-1 left-1", "bottom-1 right-1"].map((pos) => (
            <div
              key={pos}
              className={`absolute ${pos} w-6 h-6 rounded-sm border border-black/50 flex items-center justify-center`}
              style={{ backgroundColor: "#3c2612" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-200/60" />
            </div>
          ))}

          {/* Stencilled shipping stamp */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3 text-center">
            <div
              className="px-3 py-1 rounded-sm text-[10px] font-black tracking-[0.2em] uppercase text-black"
              style={{ backgroundColor: currentProduct.accentColor }}
            >
              TWIN CYCLES
            </div>
            <div className="text-[10px] font-mono font-bold text-amber-50 tracking-widest uppercase drop-shadow">
              {currentProduct.name}
            </div>
            <div className="text-[8px] font-mono text-amber-100/80 tracking-[0.15em] uppercase border border-amber-100/30 px-2 py-0.5 rounded-sm mt-0.5">
              FRAGILE · THIS SIDE UP
            </div>
          </div>
        </div>
      </div>

      {/* Modern, clean decorative footer credit */}
      <footer className="py-16 bg-black text-center border-t border-white/5 select-none pointer-events-none pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[9px] text-white/20 uppercase tracking-widest leading-relaxed">
            © 2026 TWIN CYCLES LABS INC. CODES & DESIGNS PROTECTED. PATENTS RESERVED.
          </p>
          <p className="font-mono text-[9px] text-white/20 uppercase tracking-widest leading-relaxed">
            PREMIUM CRATING DISPATCHED NATIONWIDE FROM DENVER CO
          </p>
        </div>
      </footer>

      {/* 5. GORGEOUS THICK SCREEN-EDGE FRAMES & REAL-TIME ACCENTED BORDERS (USER REQUESTED) */}
      {/* Top Frame Bar */}
      <div
        className="hidden md:block fixed top-0 left-0 right-0 h-4 md:h-6 lg:h-8 z-50 pointer-events-none"
        style={{
          backgroundColor: currentProduct.accentColor,
          transition: "background-color 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
      {/* Bottom Frame Bar */}
      <div
        className="hidden md:block fixed bottom-0 left-0 right-0 h-4 md:h-6 lg:h-8 z-50 pointer-events-none"
        style={{
          backgroundColor: currentProduct.accentColor,
          transition: "background-color 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
      {/* Left Frame Bar */}
      <div
        className="hidden md:block fixed top-0 bottom-0 left-0 w-4 md:w-6 lg:w-8 z-50 pointer-events-none"
        style={{
          backgroundColor: currentProduct.accentColor,
          transition: "background-color 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
      {/* Right Frame Bar */}
      <div
        className="hidden md:block fixed top-0 bottom-0 right-0 w-4 md:w-6 lg:w-8 z-50 pointer-events-none"
        style={{
          backgroundColor: currentProduct.accentColor,
          transition: "background-color 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />

      {/* Smooth Curved Outer Corner Masks to achieve a high-end rounded physical CRT-aesthetic */}
      {/* Top Left Corner overlay */}
      <div
        className="hidden md:block fixed left-4 top-4 md:left-6 md:top-6 lg:left-8 lg:top-8 w-12 h-12 pointer-events-none z-50 rounded-tl-[32px]"
        style={{
          boxShadow: `-32px -32px 0 32px ${currentProduct.accentColor}`,
          transition: "box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
      {/* Top Right Corner overlay */}
      <div
        className="hidden md:block fixed right-4 top-4 md:right-6 md:top-6 lg:right-8 lg:top-8 w-12 h-12 pointer-events-none z-50 rounded-tr-[32px]"
        style={{
          boxShadow: `32px -32px 0 32px ${currentProduct.accentColor}`,
          transition: "box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
      {/* Bottom Left Corner overlay */}
      <div
        className="hidden md:block fixed left-4 bottom-4 md:left-6 md:bottom-6 lg:left-8 lg:bottom-8 w-12 h-12 pointer-events-none z-50 rounded-bl-[32px]"
        style={{
          boxShadow: `-32px 32px 0 32px ${currentProduct.accentColor}`,
          transition: "box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
      {/* Bottom Right Corner overlay */}
      <div
        className="hidden md:block fixed right-4 bottom-4 md:right-6 md:bottom-6 lg:right-8 lg:bottom-8 w-12 h-12 pointer-events-none z-50 rounded-br-[32px]"
        style={{
          boxShadow: `32px 32px 0 32px ${currentProduct.accentColor}`,
          transition: "box-shadow 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        }}
      />
    </div>
  );
}

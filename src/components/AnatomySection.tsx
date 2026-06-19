import React from "react";
import { Product } from "../types";
import { Hammer, CircleAlert, Cpu, Settings, Thermometer, Shield } from "lucide-react";

interface AnatomySectionProps {
  product: Product;
  scrollProgress: number; // 0 to 1 as scrolling down through this section
  onOpenBlueprint: () => void;
}

export default function AnatomySection({ product, scrollProgress, onOpenBlueprint }: AnatomySectionProps) {
  // Highlight different parts depending on the scroll sub-phase
  const activePart = scrollProgress < 0.25
    ? "fins"
    : scrollProgress < 0.5
      ? "piston"
      : scrollProgress < 0.75
        ? "carb"
        : "gears";

  return (
    <section
      id="anatomy"
      className="relative min-h-screen lg:min-h-[150vh] w-full flex flex-col justify-center px-5 sm:px-8 py-20 md:py-24 select-none z-20 pointer-events-none md:pointer-events-auto bg-black"
    >
      {/* Background vignette divider */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black via-zinc-950/40 to-transparent pointer-events-none" />

      {/* Grid structure placing text around the central floating 3D engine */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Structural callouts for the top and base of the V-Twin */}
        <div className="lg:col-span-4 space-y-12 flex flex-col justify-end h-full">
          {/* Header Title */}
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[1px]" style={{ backgroundColor: product.accentColor }} />
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: product.accentColor }}>
                  Exploded Blueprint
                </span>
              </div>
              <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
                ENGINE ANATOMY
              </h2>
              <p className="text-xs text-white/50 leading-relaxed max-w-sm">
                As the chassis scrolls, the dual-axial cylinder blocks pull apart smoothly, exposing machined cylinders and heavy crankshaft rotations.
              </p>
            </div>

            {/* Launch core blueprint schematic sheet selector */}
            <div className="pt-1">
              <button
                onClick={onOpenBlueprint}
                className="flex items-center gap-3 px-5 py-3 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.1] hover:border-white/30 text-white transition-all text-[10px] font-black tracking-[0.25em] uppercase cursor-pointer shadow-[0_4px_15px_rgba(0,0,0,0.4)] active:scale-95"
                style={{ borderColor: `${product.accentColor}33` }}
              >
                <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: product.accentColor }} />
                LAUNCH BLUEPRINT CORE
              </button>
            </div>
          </div>

          {/* Callout 1: Dual air-cooled fins */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activePart === "fins"
                ? "bg-white/[0.04] border-white/20 shadow-xl"
                : "bg-white/[0.01] border-white/5 opacity-50"
            }`}
            style={{
              borderColor: activePart === "fins" ? product.accentColor : "rgba(255, 255, 255, 0.05)",
            }}
          >
            <div className="flex items-center gap-3">
              <Thermometer size={16} style={{ color: activePart === "fins" ? product.accentColor : "#777" }} />
              <h4 className="font-space font-bold text-xs uppercase tracking-widest text-white">
                CNC-Machined Cooling Fins
              </h4>
            </div>
            <p className="text-xs text-white/40 mt-3 leading-relaxed">
              Precision stacked circular aluminum rings design-tuned to harvest thermal drafts. Maximize heat dissociation from the combustion chamber walls even under continuous 6,500+ peak RPM load.
            </p>
          </div>

          {/* Callout 2: Internal Pistons & Valve headers */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activePart === "piston"
                ? "bg-white/[0.04] border-white/20 shadow-xl"
                : "bg-white/[0.01] border-white/5 opacity-50"
            }`}
            style={{
              borderColor: activePart === "piston" ? product.accentColor : "rgba(255, 255, 255, 0.05)",
            }}
          >
            <div className="flex items-center gap-3">
              <Shield size={16} style={{ color: activePart === "piston" ? product.accentColor : "#777" }} />
              <h4 className="font-space font-bold text-xs uppercase tracking-widest text-white">
                Crankshaft & connecting Rods
              </h4>
            </div>
            <p className="text-xs text-white/40 mt-3 leading-relaxed">
              Exposed steel piston sleeves, brass wrist-pin connections, and weighted balancing flywheels. Built from ultra-high tensile carbon alloy to absorb brutal lateral engine torque.
            </p>
          </div>
        </div>

        {/* Center: Blank spacer to accommodate the floating 3D engine model (desktop only) */}
        <div className="hidden lg:block lg:col-span-4" />

        {/* Right Side: Fuel assembly and rotational cog mechanisms */}
        <div className="lg:col-span-4 space-y-12">
          {/* Callout 3: Air Intake Manifold & Carburetor Stack */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activePart === "carb"
                ? "bg-white/[0.04] border-white/20 shadow-xl"
                : "bg-white/[0.01] border-white/5 opacity-50"
            }`}
            style={{
              borderColor: activePart === "carb" ? product.accentColor : "rgba(255, 255, 255, 0.05)",
            }}
          >
            <div className="flex items-center gap-3">
              <Cpu size={16} style={{ color: activePart === "carb" ? product.accentColor : "#777" }} />
              <h4 className="font-space font-bold text-xs uppercase tracking-widest text-white">
                Dual Carburetor Velocity Stack
              </h4>
            </div>
            <p className="text-xs text-white/40 mt-3 leading-relaxed">
              Positioned in the V-valley, the intake manifold splits fuel atomization at symmetric angles. When exploded, it slides forward to reveal the gold nozzle structures and direct mesh filtering screens.
            </p>
          </div>

          {/* Callout 4: Mechanical Timing Gears */}
          <div
            className={`p-6 rounded-2xl transition-all duration-500 border ${
              activePart === "gears"
                ? "bg-white/[0.04] border-white/20 shadow-xl"
                : "bg-white/[0.01] border-white/5 opacity-50"
            }`}
            style={{
              borderColor: activePart === "gears" ? product.accentColor : "rgba(255, 255, 255, 0.05)",
            }}
          >
            <div className="flex items-center gap-3">
              <Settings size={16} style={{ color: activePart === "gears" ? product.accentColor : "#777" }} />
              <h4 className="font-space font-bold text-xs uppercase tracking-widest text-white">
                Reaction-Rotational Cog Setup
              </h4>
            </div>
            <p className="text-xs text-white/40 mt-3 leading-relaxed">
              Heavy mechanical timing cogs located beneath the primary crankcase shields. During idle speed, the gears engage in counter-rotating configurations to deliver timing precise within 1/1000th of a second.
            </p>
          </div>

          {/* Interactive telemetry status widget */}
          <div className="p-4 rounded-xl border border-dashed border-white/10 bg-black flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CircleAlert size={14} className="text-neutral-400" />
              <span className="font-mono text-[9px] text-white/50 uppercase tracking-wider">
                Active Component Segment:
              </span>
            </div>
            <span className="font-mono text-[10px] font-bold uppercase" style={{ color: product.accentColor }}>
              {activePart === "fins" && "01. AL-FIN CHAMBER"}
              {activePart === "piston" && "02. STEEL SLEEVE"}
              {activePart === "carb" && "03. VELOCITY VALVE"}
              {activePart === "gears" && "04. COG GEARBOX"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

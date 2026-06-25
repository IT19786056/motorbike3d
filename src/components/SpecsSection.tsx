import React, { useState, useMemo } from "react";
import { Product } from "../types";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Gauge, Zap, TrendingUp, Info } from "lucide-react";

interface SpecsSectionProps {
  product: Product;
}

export default function SpecsSection({ product }: SpecsSectionProps) {
  const [hoveredRpm, setHoveredRpm] = useState<number | null>(null);

  // Generate continuous RPM curve data based on specific product engine curves
  const dynoCatalogData = useMemo(() => {
    const data = [];
    // RPM from 1000 to max RPM with intervals of 500
    const step = 500;
    const maxRpm = product.rpmMax;

    for (let rpm = 1000; rpm <= maxRpm; rpm += step) {
      // Curve equations tailored to emulate raw engine profiles
      let hpFactor = 0;
      let torqueFactor = 0;

      if (product.id === "v90") {
        // Peak torque at 4000 rpm, hp peaking at 6250
        const torqueRatio = Math.sin(((rpm - 1000) / (maxRpm - 1000)) * Math.PI);
        torqueFactor = 0.7 + torqueRatio * 0.3;
        
        const hpRatio = (rpm - 1000) / (maxRpm - 1000);
        hpFactor = Math.sin(hpRatio * (Math.PI / 2)) * 0.95 + 0.05;
      } else if (product.id === "v60") {
        // High revving, horsepower peaks near redline 7500
        const hpRatio = Math.pow((rpm - 1000) / (maxRpm - 1000), 1.6);
        hpFactor = hpRatio * 1.0;
        
        const torqueRatio = Math.sin(((rpm - 1000) / (maxRpm - 1000)) * Math.PI * 0.85);
        torqueFactor = 0.6 + torqueRatio * 0.4;
      } else if (product.id === "v45") {
        // Retro low-revving vintage thump
        const hpRatio = (rpm - 1000) / (maxRpm - 1000);
        hpFactor = Math.sin(hpRatio * (Math.PI / 2.2)) * 0.85 + 0.15;
        
        const torqueRatio = Math.sin(((rpm - 1000) / (maxRpm - 1000)) * Math.PI * 1.1);
        torqueFactor = 0.75 + torqueRatio * 0.25;
      } else {
        // v50 Supercharged beast
        const hpRatio = Math.pow((rpm - 1000) / (maxRpm - 1000), 1.2);
        hpFactor = hpRatio * 0.97 + 0.03;
        
        // Massive flat-torque curve due to supercharging
        torqueFactor = 0.95 + Math.sin(((rpm - 1000) / (maxRpm - 1000)) * Math.PI * 0.3) * 0.05;
      }

      data.push({
        rpm,
        horsepower: Math.round(hpFactor * product.hp),
        torque: Math.round(torqueFactor * product.torque),
      });
    }
    return data;
  }, [product]);

  // Current inspected readings based on hover or peak values
  const currentStat = useMemo(() => {
    if (hoveredRpm) {
      const match = dynoCatalogData.find((d) => d.rpm === hoveredRpm);
      if (match) return match;
    }
    // Return peak
    return {
      rpm: product.rpmMax,
      horsepower: product.hp,
      torque: product.torque,
    };
  }, [hoveredRpm, dynoCatalogData, product]);

  return (
    <section id="specs" className="relative w-full py-20 md:py-24 select-none px-5 sm:px-8 bg-zinc-950">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative z-10">
        
        {/* Left Side: Technical Specifications Metadata */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[1px]" style={{ backgroundColor: product.accentColor }} />
              <span className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: product.accentColor }}>
                ENGINEERING METRICS
              </span>
            </div>
            <h2 className="font-space font-extrabold text-3xl md:text-4xl text-white uppercase tracking-tight">
              SPECIFICATIONS
            </h2>
          </div>

          <p className="text-sm text-neutral-400 leading-relaxed max-w-lg">
            Each engine is handcrafted and calibrated inside our specialized acoustic testing room. Here are the core blueprint factors for the custom <span className="font-bold text-white">{product.name}</span> drivetrain assembly.
          </p>

          {/* Dynamic Specs List */}
          <div className="divide-y divide-white/5 border-t border-b border-white/5">
            {product.specs.map((spec) => (
              <div key={spec.label} className="py-4 flex items-center justify-between">
                <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                  {spec.label}
                </span>
                <span className="font-sans font-semibold text-sm text-white">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          {/* Core high-performance quotes */}
          <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex gap-4">
            <Info size={18} className="shrink-0 opacity-40 mt-0.5" />
            <p className="text-xs text-white/50 leading-relaxed">
              *All benchmark ratings recorded using 93-octane pump fuel at standard atmospheric conditions (29.92 inHg, 77°F). Dual-axial valve timing limits micro-leakages.
            </p>
          </div>
        </div>

        {/* Right Side: Dynamometer Chart Area */}
        <div className="lg:col-span-7 bg-black border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-space font-extrabold text-lg tracking-wider text-white uppercase">
                Acoustic Dynamometer Reading
              </h3>
              <p className="text-[11px] font-mono text-white/40 uppercase tracking-widest mt-0.5">
                Power Band & Crank-Torque Curve
              </p>
            </div>

            {/* Dyno status pills */}
            <div className="flex gap-4 select-none">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: product.accentColor }} />
                <span className="font-mono text-[9px] text-neutral-300 uppercase">HP</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[9px] text-neutral-300 uppercase">TORQUE</span>
              </div>
            </div>
          </div>

          {/* Dynamometer interactive values */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 p-3 sm:p-4 rounded-xl bg-zinc-950 border border-white/5">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Gauge size={12} className="text-white/40" />
                <span className="font-mono text-[9px] text-white/40 uppercase tracking-wide">ENGINE RPM</span>
              </div>
              <p className="font-mono font-bold text-base sm:text-lg text-white">
                {currentStat.rpm.toLocaleString()} <span className="text-xs font-normal opacity-40">RPM</span>
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <Zap size={12} className="text-white/40" />
                <span className="font-mono text-[9px] text-white/40 uppercase tracking-wide">HORSEPOWER</span>
              </div>
              <p className="font-mono font-bold text-base sm:text-lg" style={{ color: product.accentColor }}>
                {currentStat.horsepower} <span className="text-xs font-normal opacity-40">BHP</span>
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <TrendingUp size={12} className="text-white/40" />
                <span className="font-mono text-[9px] text-white/40 uppercase tracking-wide">NET TORQUE</span>
              </div>
              <p className="font-mono font-bold text-base sm:text-lg text-emerald-400">
                {currentStat.torque} <span className="text-xs font-normal opacity-40">LB-FT</span>
              </p>
            </div>
          </div>

          {/* Recharts Dyno graph */}
          <div className="h-[280px] w-full bg-black/40 rounded-lg relative overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={dynoCatalogData}
                margin={{ top: 15, right: 15, left: -20, bottom: 5 }}
                onMouseMove={(state: any) => {
                  if (state && state.activePayload && state.activePayload.length > 0) {
                    setHoveredRpm(state.activePayload[0].payload.rpm);
                  }
                }}
                onMouseLeave={() => setHoveredRpm(null)}
              >
                <defs>
                  {/* Accent theme HP gradient */}
                  <linearGradient id="hpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={product.accentColor} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={product.accentColor} stopOpacity={0.0} />
                  </linearGradient>
                  {/* Torque green gradient */}
                  <linearGradient id="torqueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="rpm"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 9, fontFamily: "monospace" }}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 9, fontFamily: "monospace" }}
                />
                <Tooltip
                  cursor={{ stroke: "rgba(255,255,255,0.15)", strokeWidth: 1 }}
                  content={({ active, payload }) => null} // handled in top state block
                />
                <Area
                  type="monotone"
                  dataKey="horsepower"
                  stroke={product.accentColor}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#hpGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="torque"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#torqueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[10px] font-mono text-center text-white/30 lowercase italic select-none">
            - Slide mouse side-to-side across the graph area to inspect real-time measurements -
          </p>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { X, ShieldAlert, Cpu, Settings, Thermometer, Layers, LayoutGrid, Info } from "lucide-react";
import { Product } from "../types";

interface BlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

type BlueprintStage = "assembly" | "top_end" | "crankcase" | "explosion";

interface KeyComponent {
  id: string;
  name: string;
  label: string;
  alloy: string;
  rating: string;
  gridPos: string;
  description: string;
  specs: { label: string; value: string }[];
}

export default function BlueprintModal({ isOpen, onClose, product }: BlueprintModalProps) {
  const [activeStage, setActiveStage] = useState<BlueprintStage>("assembly");
  const [selectedComp, setSelectedComp] = useState<string | null>("piston");

  if (!isOpen) return null;

  const accentColor = product.accentColor;

  // Key components for the engineering grid explosion inspection
  const keyComponents: KeyComponent[] = [
    {
      id: "piston",
      name: "Forged T6 Aluminum Piston",
      label: "PISTON HEAD",
      alloy: "T6-6061 Hard Forged Alloy",
      rating: "850°C Max Temp / 6.2 Gpa Yield",
      gridPos: "GRID POS: A-01",
      description: "Lightweight dome crown piston with twin compression ring grooves, dry-film lubricant coated skirts to minimize cylinder drag.",
      specs: [
        { label: "Bore Diameter", value: product.boreStroke.split(" x ")[0] + " mm" },
        { label: "Skirt Coating", value: "Molybdenum Disulfide" },
        { label: "Weight", value: "340 grams" }
      ]
    },
    {
      id: "rings",
      name: "Tapered Compression & Oil Rings",
      label: "COMPRESSION RINGS",
      alloy: "Ductile Iron & PVD Nitride",
      rating: "280 Bar Burst Pressure Limit",
      gridPos: "GRID POS: A-02",
      description: "Triple-ring seal stack ensuring complete combustion compression retaining and thermal heat path to the aluminum cylinder fins.",
      specs: [
        { label: "Top Ring Thickness", value: "1.2 mm" },
        { label: "Scraper Width", value: "1.5 mm" },
        { label: "Oil Rail Tension", value: "18 N" }
      ]
    },
    {
      id: "master_rod",
      name: "Heavy-Duty Master Connecting Rod",
      label: "MASTER ROD",
      alloy: "4340 Chromoly Forged Steel",
      rating: "11,800 RPM Tensile Rating",
      gridPos: "GRID POS: B-01",
      description: "Direct ride on the crankpin, carrying the vital link bridge bracket pin that handles the parallel oscillation of the slave piston rod.",
      specs: [
        { label: "Rod Length", value: "152.4 mm" },
        { label: "Journal Diameter", value: "45.0 mm" },
        { label: "H-Beam Structural", value: "Reinforced Profile" }
      ]
    },
    {
      id: "slave_rod",
      name: "Articulated Slave Connecting Rod",
      label: "SLAVE ROD",
      alloy: "4340 Chromoly Forged Steel",
      rating: "10,500 Lbf Compression Peak",
      gridPos: "GRID POS: B-02",
      description: "Articulates smoothly on the secondary link pin directly connected to the master rod shoulder block, allowing correct dual-v timing sync.",
      specs: [
        { label: "Connection Profile", value: "Yoked Articulation" },
        { label: "Pin Offsetting", value: "18.5 Degrees" },
        { label: "Bearing Type", value: "Needle Roller Cage" }
      ]
    },
    {
      id: "crankshaft",
      name: "Single-Pin Counterweighted Crankshaft",
      label: "CRANKSHAFT ASSEMBLY",
      alloy: "8620 Nickel-Chromium Steel",
      rating: "9,500 Nm Rotational Torque",
      gridPos: "GRID POS: C-01",
      description: "Pre-balanced crankshaft block featuring fully integrated radial flywheels designed to damp out secondary V-Twin balance frequencies.",
      specs: [
        { label: "Stroke Cycle", value: product.boreStroke.split(" x ")[1] || "95 mm" },
        { label: "Journal Polish", value: "0.08 Ra Micro" },
        { label: "Flywheel Mass", value: "4.8 kg" }
      ]
    },
    {
      id: "valvetrain",
      name: "High-Lift Pushrod & Rocker Gear",
      label: "OHV VALVE SYSTEM",
      alloy: "Titanium Rods / Tool Steel Rocker",
      rating: "0.22 Sec Max Valve Lift Duration",
      gridPos: "GRID POS: D-01",
      description: "Overhead valve (OHV) pushrod linkage operated by a precision cam block with hardened roller-rockers giving rapid breathing flow.",
      specs: [
        { label: "Pushrod Diameter", value: "ef-8.0 mm" },
        { label: "Valve Head Diam.", value: "32 mm (Intake)" },
        { label: "Spring Coils", value: "Double Valve Rate" }
      ]
    },
    {
      id: "timing_gears",
      name: "Complex Timing Gear Train",
      label: "TIMING GEAR SYSTEM",
      alloy: "Mn-Cr Carbonized Steel Gears",
      rating: "True Mechanical Backlash Free",
      gridPos: "GRID POS: D-02",
      description: "Tri-gear timing structure mounted on the crankcase front side. Intermeshes perfectly to rotate cams at exactly half the speed of the crank.",
      specs: [
        { label: "Gear Modulus", value: "1.25" },
        { label: "Teeth Ratio", value: "24T Drive / 48T Cam" },
        { label: "Noise Rating", value: "< 58 dBA Helix" }
      ]
    }
  ];

  const currentComp = keyComponents.find(c => c.id === selectedComp) || keyComponents[0];

  return (
    <div data-lenis-prevent className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-y-auto">
      {/* Decorative Technical Grid Background mapping the vibe */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-blue-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div 
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full filter blur-[100px] pointer-events-none" 
        style={{ backgroundColor: `${accentColor}05` }}
      />

      {/* Main Engineering Interface */}
      <div className="relative bg-[#0d0f14] border border-white/10 w-full max-w-6xl rounded-3xl overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.9)] flex flex-col h-[88vh] max-h-[850px] z-10">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-black/40">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 flex flex-col justify-center items-center gap-[3px] border border-white/30 rounded">
              <div className="w-2.5 h-[1px] bg-white"></div>
              <div className="w-2.5 h-[1px] bg-white"></div>
              <div className="w-2.5 h-[1px] bg-white"></div>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-widest text-white uppercase flex items-center gap-2">
                TWIN CYCLES DRAFTING SHEETS
                <span className="text-[10px] bg-white/15 px-2 py-0.5 rounded text-white/50 font-mono font-normal">CAD V3.0</span>
              </h1>
              <p className="text-[10px] font-mono text-white/30 tracking-wide uppercase mt-0.5">
                CLASSIC OHV V-TWIN / {product.name} SPECIFIC MODEL EXPLORATIONS
              </p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 flex items-center justify-center cursor-pointer transition-colors text-white/60 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Area split left (Interactive Diagram) / right (Controls & Technical Data) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
          
          {/* Left Column: Interactive Diagram Display (7 cols) */}
          <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col bg-[#08090d] relative p-6 justify-center">
            
            {/* Engineering Grid Sheet Center Stage */}
            <div className="absolute inset-0 bg-[#06070a] bg-[linear-gradient(to_right,rgba(0,149,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,149,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
            
            {/* Drafting blueprint markers */}
            <div className="absolute top-4 left-4 font-mono text-[9px] text-white/20 select-none">
              TC-DVTX-2026 // REF01-A
            </div>
            <div className="absolute top-4 right-4 font-mono text-[9px] text-white/20 select-none">
              SECTION_PLANE: {activeStage === "assembly" ? "00_FRONT" : activeStage === "top_end" ? "01_STAGE_TOP" : activeStage === "crankcase" ? "02_STAGE_BASE" : "03_GRID_XPL"}
            </div>
            <div className="absolute bottom-4 left-4 font-mono text-[9px] text-white/20 select-none">
              SCALE: 1:1.6 CRANK RATIO
            </div>

            {/* Main Interactive CAD Blueprint Area (High-Fidelity SVG Diagram representing OHV V-Twin details) */}
            <div className="relative w-full aspect-[4/3] flex items-center justify-center p-4">
              
              {/* Dynamic SVG Schematic Render based on active stage */}
              <svg viewBox="0 0 400 300" className="w-full h-full text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.05)] select-none">
                {/* Background Grid Accent Circles */}
                <circle cx="200" cy="180" r="90" fill="none" stroke="rgba(255,255,255,0.02)" strokeDasharray="3 3" />
                <circle cx="200" cy="180" r="120" fill="none" stroke="rgba(255,255,255,0.01)" strokeDasharray="6 3" />
                <line x1="200" y1="20" x2="200" y2="280" stroke="rgba(255,255,255,0.03)" strokeDasharray="5 5" />
                <line x1="40" y1="180" x2="360" y2="180" stroke="rgba(255,255,255,0.03)" strokeDasharray="5 5" />

                {/* Cylinder Angle Axes (V-Twin angle) */}
                {/* Left Cylinder Axis (-30 deg) */}
                <line x1="200" y1="180" x2="100" y2="40" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 4" strokeWidth="1.5" />
                {/* Right Cylinder Axis (+30 deg) */}
                <line x1="200" y1="180" x2="300" y2="40" stroke="rgba(255,255,255,0.04)" strokeDasharray="2 4" strokeWidth="1.5" />

                {/* 1. STAGE: ASSEMBLY VIEW */}
                {activeStage === "assembly" && (
                  <g className="transition-all duration-500 animate-fadeIn">
                    {/* Symmetrical Crankcase */}
                    <circle cx="200" cy="180" r="45" fill="#131722" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                    <circle cx="200" cy="180" r="30" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                    <circle cx="200" cy="180" r="10" fill="#1e2330" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
                    <path d="M150 180 h -20 v 30 h 20 Z" fill="#1e2330" stroke="rgba(255,255,255,0.3)" />
                    <rect x="180" y="222" width="40" height="20" rx="3" fill="#1c202d" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                    
                    {/* Left Cylinder Block (Assembled fins) */}
                    <g transform="translate(200, 180) rotate(-30) translate(0, -90)">
                      <rect x="-24" y="-45" width="48" height="90" fill="#131722" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                      {/* Stack of cooling fin outlines */}
                      {[-35, -25, -15, -5, 5, 15, 25, 35].map((y, idx) => (
                        <line key={idx} x1="-32" y1={y} x2="32" y2={y} stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                      ))}
                      {/* Bold Valve Cover */}
                      <rect x="-28" y="-62" width="56" height="18" rx="4" fill="#1a2030" stroke={accentColor} strokeWidth="2.5" />
                      <line x1="-20" y1="-53" x2="20" y2="-53" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                      <circle cx="-15" cy="-53" r="1.5" fill={accentColor} />
                      <circle cx="15" cy="-53" r="1.5" fill={accentColor} />
                    </g>

                    {/* Right Cylinder Block (Assembled fins) */}
                    <g transform="translate(200, 180) rotate(30) translate(0, -90)">
                      <rect x="-24" y="-45" width="48" height="90" fill="#131722" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                      {[-35, -25, -15, -5, 5, 15, 25, 35].map((y, idx) => (
                        <line key={idx} x1="-32" y1={y} x2="32" y2={y} stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                      ))}
                      <rect x="-28" y="-62" width="56" height="18" rx="4" fill="#1a2030" stroke={accentColor} strokeWidth="2.5" />
                      <line x1="-20" y1="-53" x2="20" y2="-53" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                      <circle cx="-15" cy="-53" r="1.5" fill={accentColor} />
                      <circle cx="15" cy="-53" r="1.5" fill={accentColor} />
                    </g>

                    {/* Central Air Filtration shell */}
                    <circle cx="200" cy="115" r="22" fill="#181c26" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
                    <circle cx="200" cy="115" r="15" fill="none" stroke={accentColor} strokeWidth="1.5" />
                    <line x1="175" y1="125" x2="190" y2="120" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                    <line x1="225" y1="125" x2="210" y2="120" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                    
                    {/* Clean callouts in gray blueprint style */}
                    <g stroke="rgba(255,255,255,0.15)" strokeWidth="0.8">
                      <line x1="120" y1="80" x2="70" y2="80" />
                      <line x1="280" y1="80" x2="330" y2="80" />
                      <line x1="200" y1="210" x2="140" y2="245" />
                    </g>
                    <text x="65" y="75" className="font-mono text-[8px] fill-white/40 text-right">LEFT OHV BANK</text>
                    <text x="335" y="75" className="font-mono text-[8px] fill-white/40 text-left">RIGHT OHV BANK</text>
                    <text x="135" y="258" className="font-mono text-[8px] fill-white/40 text-right">CRANK BALANCER</text>
                  </g>
                )}

                {/* 2. STAGE 1: TOP END INTERNAL */}
                {activeStage === "top_end" && (
                  <g className="transition-all duration-500 animate-fadeIn">
                    {/* Crankcase Outline */}
                    <circle cx="200" cy="180" r="45" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3" />
                    
                    {/* Left Cylinder Sleeve Cross Section */}
                    <g transform="translate(200, 180) rotate(-30) translate(0, -90)">
                      {/* Piston Head inside */}
                      <g transform="translate(0, -10)">
                        {/* Compression Rings */}
                        <line x1="-22" y1="-15" x2="22" y2="-15" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                        <line x1="-22" y1="-10" x2="22" y2="-10" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                        <rect x="-22" y="-18" width="44" height="32" rx="1" fill="#131722" stroke={accentColor} strokeWidth="1.5" />
                        <circle cx="0" cy="0" r="5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                        <text x="-2" y="11" className="font-mono text-[6px] fill-white/40 leading-none">B-01</text>
                      </g>
                      
                      {/* Sleeve Walls Panel (Cutaway highlighted in copper/orange) */}
                      <rect x="-24" y="-45" width="48" height="90" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                      <line x1="-24" y1="-45" x2="-24" y2="45" stroke={accentColor} strokeWidth="2.5" />
                      <line x1="24" y1="-45" x2="24" y2="45" stroke={accentColor} strokeWidth="2.5" />

                      {/* Overhead valve gear detail - Pushrods */}
                      <line x1="-16" y1="-45" x2="-16" y2="45" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
                      <line x1="16" y1="-45" x2="16" y2="45" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
                      
                      {/* Rocker Arms & Springs inside the valve cover */}
                      <g transform="translate(0, -52)">
                        {/* Rocker pivot */}
                        <circle cx="-10" cy="-2" r="3" fill="none" stroke="white" strokeWidth="1" />
                        <circle cx="10" cy="-2" r="3" fill="none" stroke="white" strokeWidth="1" />
                        <line x1="-18" y1="-2" x2="2" y2="-5" stroke="white" strokeWidth="1.5" />
                        <line x1="18" y1="-2" x2="-2" y2="-5" stroke="white" strokeWidth="1.5" />
                        {/* Valve heads (overhead valves) */}
                        <line x1="-8" y1="-5" x2="-8" y2="5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                        <line x1="8" y1="-5" x2="8" y2="5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
                        <line x1="-12" y1="5" x2="-4" y2="5" stroke="white" strokeWidth="1.5" />
                        <line x1="4" y1="5" x2="12" y2="5" stroke="white" strokeWidth="1.5" />
                      </g>
                    </g>
                    
                    {/* Right Cylinder Sleeve Cross Section */}
                    <g transform="translate(200, 180) rotate(30) translate(0, -90)">
                      {/* Piston Head inside */}
                      <g transform="translate(0, 10)">
                        <rect x="-22" y="-18" width="44" height="32" rx="1" fill="#131722" stroke={accentColor} strokeWidth="1.5" />
                        <circle cx="0" cy="0" r="5" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                      </g>
                      
                      <rect x="-24" y="-45" width="48" height="90" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
                      <line x1="-24" y1="-45" x2="-24" y2="45" stroke={accentColor} strokeWidth="2.5" />
                      <line x1="24" y1="-45" x2="24" y2="45" stroke={accentColor} strokeWidth="2.5" />

                      <line x1="-16" y1="-45" x2="-16" y2="45" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
                      <line x1="16" y1="-45" x2="16" y2="45" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />

                      <g transform="translate(0, -52)">
                        <circle cx="-10" cy="-2" r="3" fill="none" stroke="white" strokeWidth="1" />
                        <circle cx="10" cy="-2" r="3" fill="none" stroke="white" strokeWidth="1" />
                        <line x1="-18" y1="-2" x2="2" y2="-5" stroke="white" strokeWidth="1.5" />
                        <line x1="18" y1="-2" x2="-2" y2="-5" stroke="white" strokeWidth="1.5" />
                      </g>
                    </g>

                    {/* Labeled features with lead lines */}
                    <g stroke="rgba(255,255,255,0.3)" strokeWidth="0.8">
                      <line x1="90" y1="50" x2="45" y2="50" />
                      <line x1="150" y1="110" x2="95" y2="110" />
                      <line x1="310" y1="50" x2="355" y2="50" />
                    </g>
                    <text x="40" y="45" className="font-mono text-[8px] fill-white/50 text-right">OVERHEAD ROCKERS</text>
                    <text x="360" y="45" className="font-mono text-[8px] fill-white/50 text-left">PVD COMPRESSION RINGS</text>
                    <text x="90" y="105" className="font-mono text-[8px] fill-white/50 text-right">DUAL INT/EXH PUSHRODS</text>
                  </g>
                )}

                {/* 3. STAGE 2: CRANKCASE INTERNAL */}
                {activeStage === "crankcase" && (
                  <g className="transition-all duration-500 animate-fadeIn">
                    {/* Symmetrical Crankcase Outer Boundary (translucent blueprint map) */}
                    <circle cx="200" cy="180" r="50" fill="#0c101d" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                    
                    {/* Flywheel disc boundary */}
                    <circle cx="200" cy="180" r="42" fill="none" stroke={accentColor} strokeWidth="1.5" strokeDasharray="4 2" />

                    {/* Single Crankpin at top center of crank travel */}
                    <circle cx="200" cy="155" r="11" fill="#131722" stroke="white" strokeWidth="2" />
                    <circle cx="200" cy="155" r="4" fill="white" />

                    {/* MASTER CONNECTING ROD (Connected directly to single crankpin) */}
                    <g transform="translate(200, 180) rotate(-15)">
                      {/* Crankpin connection hub */}
                      <path d="M-10 -25 L -4 -105 L 4 -105 L 10 -25 Z" fill="#1b2130" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
                      {/* Master rod bridge offset bracket (single pin for slave rod) */}
                      <circle cx="10" cy="-35" r="4.5" fill={accentColor} stroke="white" strokeWidth="1" />
                      <circle cx="10" cy="-35" r="1.5" fill="black" />
                    </g>

                    {/* SLAVE CONNECTING ROD (Linked to bracket pin on master rod) */}
                    {/* Points towards right piston head */}
                    <g>
                      <line x1="210" y1="145" x2="260" y2="105" stroke={accentColor} strokeWidth="3" />
                      {/* Pin linkages */}
                      <circle cx="210" cy="145" r="3.5" fill="none" stroke="white" strokeWidth="1" />
                      <circle cx="260" cy="105" r="3.5" fill="none" stroke="white" strokeWidth="1" />
                    </g>

                    {/* Left piston link too */}
                    <g>
                      <line x1="195" y1="150" x2="140" y2="105" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                    </g>

                    {/* Multi-gear precision timing train side assembly overlay */}
                    <g transform="translate(200, 180) scale(0.9)">
                      {/* Crank drive gear */}
                      <circle cx="0" cy="0" r="14" fill="#131722" stroke="white" strokeWidth="1" />
                      {/* Teethed tick marks around gears */}
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                        <line key={deg} x1="0" y1="12" x2="0" y2="16" stroke="rgba(255,255,255,0.5)" strokeWidth="1" transform={`rotate(${deg})`} />
                      ))}

                      {/* Cam gear left */}
                      <g transform="translate(-24, 18)">
                        <circle cx="0" cy="0" r="12" fill="#131722" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                          <line key={deg} x1="0" y1="10" x2="0" y2="14" stroke="rgba(255,255,255,0.3)" strokeWidth="1" transform={`rotate(${deg})`} />
                        ))}
                      </g>

                      {/* Cam gear right */}
                      <g transform="translate(24, 18)">
                        <circle cx="0" cy="0" r="12" fill="#131722" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                          <line key={deg} x1="0" y1="10" x2="0" y2="14" stroke="rgba(255,255,255,0.3)" strokeWidth="1" transform={`rotate(${deg})`} />
                        ))}
                      </g>
                    </g>

                    {/* Symmetrical lead lines */}
                    <g stroke="rgba(255,255,255,0.25)" strokeWidth="0.8">
                      <line x1="210" y1="145" x2="275" y2="150" />
                      <line x1="175" y1="160" x2="110" y2="155" />
                      <line x1="200" y1="155" x2="200" y2="245" />
                    </g>
                    <text x="280" y="153" className="font-mono text-[8px] fill-white/50 text-left">SLAVE ARTICULATED PIN</text>
                    <text x="105" y="158" className="font-mono text-[8px] fill-white/50 text-right">MASTER H-BEAM CONNECTING</text>
                    <text x="200" y="255" className="font-mono text-[8px] fill-white/50 text-center">SINGLE CRANKPIN / 8620 FLYWHEEL</text>
                  </g>
                )}

                {/* 4. KEY COMPONENT EXPLOSION */}
                {activeStage === "explosion" && (
                  <g className="transition-all duration-500 animate-fadeIn text-white">
                    {/* Component Grid Blocks */}
                    {/* PISTON */}
                    <g transform="translate(50, 40)" className="cursor-pointer" onClick={() => setSelectedComp("piston")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "piston" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "piston" ? "1.5" : "1"} />
                      <rect x="-10" y="-10" width="20" height="15" fill="none" stroke="white" strokeWidth="1" />
                      {/* Rings details */}
                      <line x1="-12" y1="-4" x2="12" y2="-4" stroke="white" strokeWidth="1" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">A-01 PISTON</text>
                    </g>

                    {/* RINGS */}
                    <g transform="translate(130, 40)" className="cursor-pointer" onClick={() => setSelectedComp("rings")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "rings" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "rings" ? "1.5" : "1"} />
                      <circle cx="0" cy="-3" r="10" fill="none" stroke="white" strokeWidth="1" />
                      <line x1="7" y1="4" x2="10" y2="4" stroke="white" strokeWidth="1" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">A-02 RINGS</text>
                    </g>

                    {/* MASTER ROD */}
                    <g transform="translate(210, 40)" className="cursor-pointer" onClick={() => setSelectedComp("master_rod")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "master_rod" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "master_rod" ? "1.5" : "1"} />
                      <path d="M-8 8 L -3 -12 L 3 -12 L 8 8 Z" fill="none" stroke="white" strokeWidth="1" />
                      <circle cx="3" cy="-2" r="1.5" fill="white" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">B-01 M-ROD</text>
                    </g>

                    {/* SLAVE ROD */}
                    <g transform="translate(290, 40)" className="cursor-pointer" onClick={() => setSelectedComp("slave_rod")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "slave_rod" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "slave_rod" ? "1.5" : "1"} />
                      <path d="M-6 8 L -3 -12 L 3 -12 L 6 8 Z" fill="none" stroke="white" strokeWidth="1" strokeDasharray="2 1" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">B-02 S-ROD</text>
                    </g>

                    {/* CRANKSHAFT */}
                    <g transform="translate(90, 130)" className="cursor-pointer" onClick={() => setSelectedComp("crankshaft")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "crankshaft" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "crankshaft" ? "1.5" : "1"} />
                      <circle cx="0" cy="0" r="10" fill="none" stroke="white" strokeWidth="1" />
                      <rect x="-3" y="-3" width="6" height="6" fill="none" stroke="white" strokeWidth="1" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">C-01 CRANK</text>
                    </g>

                    {/* VALVETRAIN */}
                    <g transform="translate(170, 130)" className="cursor-pointer" onClick={() => setSelectedComp("valvetrain")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "valvetrain" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "valvetrain" ? "1.5" : "1"} />
                      <line x1="-8" y1="8" x2="8" y2="-8" stroke="white" strokeWidth="1.5" />
                      <line x1="-12" y1="-8" x2="-4" y2="-8" stroke="white" strokeWidth="1" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">D-01 OHV VALVE</text>
                    </g>

                    {/* TIMING GEARS */}
                    <g transform="translate(250, 130)" className="cursor-pointer" onClick={() => setSelectedComp("timing_gears")}>
                      <rect x="-15" y="-15" width="30" height="30" rx="3" fill="#12151f" stroke={selectedComp === "timing_gears" ? accentColor : "rgba(255,255,255,0.1)"} strokeWidth={selectedComp === "timing_gears" ? "1.5" : "1"} />
                      <circle cx="-6" cy="0" r="6" fill="none" stroke="white" strokeWidth="1" />
                      <circle cx="6" cy="2" r="5" fill="none" stroke="white" strokeWidth="1" />
                      <text x="0" y="24" className="font-mono text-[6px] fill-white/40 text-center" textAnchor="middle">D-02 GEARS</text>
                    </g>

                    {/* Exploded diagram instruction text */}
                    <text x="200" y="225" className="font-mono text-[10px] fill-white/60 text-center" style={{ fill: accentColor }}>
                      ★ SELECT ANY GRID ELEMENT TO POPULATE SPECIFICATION SHEETS ★
                    </text>
                    <text x="200" y="242" className="font-mono text-[8px] fill-white/30 text-center uppercase tracking-wide">
                      Showing modular components laid out in structured engineering grid.
                    </text>
                  </g>
                )}
              </svg>
            </div>
            
            {/* Status light */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[9px] text-white/40 uppercase">RENDER_ENGINE: ONLINE</span>
            </div>
          </div>

          {/* Right Column: Controls, Stages & Metadata Specification Panels (5 cols) */}
          <div className="lg:col-span-5 flex flex-col bg-[#0d0f14] p-6 lg:p-8 justify-between overflow-y-auto">
            
            {/* Stage Selector (Sequential Blueprint Slider Vibe) */}
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest block mb-2">TECHNICAL NAVIGATION</span>
                <h3 className="font-sans font-extrabold text-base text-white tracking-wide uppercase">
                  BLUEPRINT STAGE SELECTOR
                </h3>
              </div>

              {/* Actionable Sequential Blocks */}
              <div className="space-y-3">
                <button
                  onClick={() => setActiveStage("assembly")}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    activeStage === "assembly"
                      ? "bg-white/[0.04] stroke-[1.5]"
                      : "bg-transparent border-white/5 opacity-50 hover:bg-white/[0.02]"
                  }`}
                  style={{ borderColor: activeStage === "assembly" ? accentColor : "rgba(255, 255, 255, 0.05)" }}
                >
                  <div className="flex items-center gap-3">
                    <Layers size={16} style={{ color: activeStage === "assembly" ? accentColor : "#666" }} />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">01. FULL ASSEMBLY</h4>
                      <p className="text-[10px] font-mono text-white/40 uppercase mt-0.5">FRONT-QUARTER PRISTINE VIEW</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white/30">01 / 04</span>
                </button>

                <button
                  onClick={() => setActiveStage("top_end")}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    activeStage === "top_end"
                      ? "bg-white/[0.04] stroke-[1.5]"
                      : "bg-transparent border-white/5 opacity-50 hover:bg-white/[0.02]"
                  }`}
                  style={{ borderColor: activeStage === "top_end" ? accentColor : "rgba(255, 255, 255, 0.05)" }}
                >
                  <div className="flex items-center gap-3">
                    <Thermometer size={16} style={{ color: activeStage === "top_end" ? accentColor : "#666" }} />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">02. STAGE 1: TOP END INTERNAL</h4>
                      <p className="text-[10px] font-mono text-white/40 uppercase mt-0.5">VALVETRAIN & CYLINDER PHANTOMS</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white/30">02 / 04</span>
                </button>

                <button
                  onClick={() => setActiveStage("crankcase")}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    activeStage === "crankcase"
                      ? "bg-white/[0.04]"
                      : "bg-transparent border-white/5 opacity-50 hover:bg-white/[0.02]"
                  }`}
                  style={{ borderColor: activeStage === "crankcase" ? accentColor : "rgba(255, 255, 255, 0.05)" }}
                >
                  <div className="flex items-center gap-3">
                    <Settings size={16} style={{ color: activeStage === "crankcase" ? accentColor : "#666" }} />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">03. STAGE 2: CRANKCASE INTERNAL</h4>
                      <p className="text-[10px] font-mono text-white/40 uppercase mt-0.5">TIMING train & CONNECTING RODS</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white/30">03 / 04</span>
                </button>

                <button
                  onClick={() => setActiveStage("explosion")}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    activeStage === "explosion"
                      ? "bg-white/[0.04]"
                      : "bg-transparent border-white/5 opacity-50 hover:bg-white/[0.02]"
                  }`}
                  style={{ borderColor: activeStage === "explosion" ? accentColor : "rgba(255, 255, 255, 0.05)" }}
                >
                  <div className="flex items-center gap-3">
                    <LayoutGrid size={16} style={{ color: activeStage === "explosion" ? accentColor : "#666" }} />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">04. KEY COMPONENT EXPLOSION</h4>
                      <p className="text-[10px] font-mono text-white/40 uppercase mt-0.5">ENGINE COMPONENT GRID RANGE</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-white/30">04 / 04</span>
                </button>
              </div>
            </div>

            {/* Dynamic details bottom box for active select stage */}
            <div className="mt-8 pt-6 border-t border-white/10">
              {activeStage !== "explosion" ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Info size={14} style={{ color: accentColor }} />
                    <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest font-semibold">STAGE SUMMARY INFO</span>
                  </div>
                  
                  <h4 className="text-sm font-bold text-white uppercase">
                    {activeStage === "assembly" && "Fully Clad Engine Housing"}
                    {activeStage === "top_end" && "Dual Axial Chamber Compression"}
                    {activeStage === "crankcase" && "Single Crankpin Bearing Mechanics"}
                  </h4>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {activeStage === "assembly" && "Presents the complete polished chrome housing exterior of the engine, highlighting aesthetic cooling fin contours, central carburetor velocity stack integration, and carbon composite valve headers designed as a premium custom masterpiece."}
                    {activeStage === "top_end" && "Strips down exterior shrouds to expose inner cylinder sleeves. Highlights titanium-alloy pushrods operating overhead valve rocker gear and double valve rate springs. Reveals ductile compression rings sealing maximum combustible forces."}
                    {activeStage === "crankcase" && "Reveals crankshaft geometry inside the engine core. Includes the single crankpin bearing where the master connective rod integrates directly. Pinpoints the articulated bracket slot where the secondary slave connecting rod is yoked inside the 45-degree angle V cylinder line."}
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-2 font-mono text-[10px]">
                    <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                      <span className="text-white/30 uppercase block mb-1">Cylinder Angle</span>
                      <span className="text-white font-bold">{product.displacement.includes("1,802") ? "90" : "45"} Degrees</span>
                    </div>
                    <div className="p-3 rounded-lg bg-black/40 border border-white/5">
                      <span className="text-white/30 uppercase block mb-1">Induction</span>
                      <span className="text-white font-bold">{product.cooling}</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Explosion Grid Custom Component Inspector */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Cpu size={14} style={{ color: accentColor }} />
                      <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest font-semibold">COMPONENT ANALYSIS</span>
                    </div>
                    <span className="font-mono text-[9px] text-[#FF5722] uppercase tracking-wider font-semibold border border-[#FF5722]/20 px-2 py-0.5 rounded bg-[#FF5722]/5" style={{ color: accentColor, borderColor: `${accentColor}33` }}>
                      {currentComp.gridPos}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white uppercase">
                    {currentComp.name}
                  </h4>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {currentComp.description}
                  </p>

                  <div className="divide-y divide-white/5 border-t border-b border-white/5 pt-1">
                    <div className="py-2 flex justify-between text-[10px] font-mono">
                      <span className="text-white/30 uppercase">MATERIAL ALLOY</span>
                      <span className="text-white font-bold uppercase">{currentComp.alloy}</span>
                    </div>
                    <div className="py-2 flex justify-between text-[10px] font-mono">
                      <span className="text-white/30 uppercase">STRESS EXTREME LIMIT</span>
                      <span className="text-white font-bold uppercase">{currentComp.rating}</span>
                    </div>
                  </div>

                  {/* Component specific small-spec tags */}
                  <div className="grid grid-cols-3 gap-2 font-mono text-[9px] pt-1">
                    {currentComp.specs.map((s, idx) => (
                      <div key={idx} className="p-2 rounded bg-black/40 border border-white/5">
                        <span className="text-white/30 uppercase block leading-none mb-1 text-[8px] truncate">{s.label}</span>
                        <span className="text-white font-bold block truncate">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

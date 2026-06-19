import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "v90",
    name: "TWIN-AXIAL V-90",
    subtitle: "PERFORMANCE AIR-COOLED V-TWIN",
    price: "$18,499.99",
    bgTextLeft: "TW",
    bgTextRight: "N",
    accentColor: "#FF5722", // Performance Orange
    valveCoverColor: "#D03000", // Crimson / Custom red
    hp: 125,
    torque: 118,
    displacement: "1,802 cc",
    cooling: "Air/Oil Cooled",
    boreStroke: "107.1 mm x 100 mm",
    rpmMax: 6250,
    description: "The crown jewel of traditional power. Armed with massive dual-axial cooling fins, deep rumbling chrome exhaust chambers, and direct injection, the V-90 provides an unmatched raw mechanical feel combined with surgical throttle response.",
    specs: [
      { label: "ENGINE TYPE", value: "Pushrod V-Twin OHV" },
      { label: "DISPLACEMENT", value: "1,802 cc (110 ci)" },
      { label: "CYLINDER ANGLE", value: "90 Degrees" },
      { label: "COMPRESSION RATIO", value: "10.2:1" },
      { label: "FUEL SYSTEM", value: "ESPFI Sequential Port Injection" },
      { label: "VALVE TRAIN", value: "4 Valves per Cylinder, Hydraulic lifters" }
    ]
  },
  {
    id: "v60",
    name: "SUPERVOLT V-60",
    subtitle: "HYBRID HIGH-REVVING PLATFORM",
    price: "$21,999.00",
    bgTextLeft: "CO",
    bgTextRight: "L",
    accentColor: "#00BCFF", // Electric Blue
    valveCoverColor: "#0062FE", // Deep Metallic Blue
    hp: 142,
    torque: 135,
    displacement: "1,940 cc",
    cooling: "Liquid Stacked Fins",
    boreStroke: "109 mm x 103 mm",
    rpmMax: 7500,
    description: "Built for speed. The V-60 has a narrow cylinder angle for reduced vibration and compact installation, featuring liquid cooling channels integrated directly alongside the heat-dissipating chrome fins.",
    specs: [
      { label: "ENGINE TYPE", value: "DOHC 4-Valve V-Twin" },
      { label: "DISPLACEMENT", value: "1,940 cc (118 ci)" },
      { label: "CYLINDER ANGLE", value: "60 Degrees" },
      { label: "COMPRESSION RATIO", value: "11.5:1" },
      { label: "FUEL SYSTEM", value: "Direct Cylinder Atomizer" },
      { label: "VALVE TRAIN", value: "Double Overhead Cam, Chain-drive" }
    ]
  },
  {
    id: "v45",
    name: "SPINFIRE V-45",
    subtitle: "CLASSIC BOARDRACER RETRO-FIT",
    price: "$16,250.00",
    bgTextLeft: "SP",
    bgTextRight: "N",
    accentColor: "#EEEF20", // Neon Yellow
    valveCoverColor: "#AA9900", // Gold-Yellow
    hp: 110,
    torque: 112,
    displacement: "1,622 cc",
    cooling: "Retro Air-Cooled",
    boreStroke: "101.5 mm x 100 mm",
    rpmMax: 5800,
    description: "Pure analog heritage. The V-45 sports a nostalgic, razor-sharp 45-degree angle with highly polished chrome surfaces. Equipped with an authentic dual-carburetor linkage, it brings back the authentic thump of early high-speed racing.",
    specs: [
      { label: "ENGINE TYPE", value: "Vintage Twin-Cam" },
      { label: "DISPLACEMENT", value: "1,622 cc (99 ci)" },
      { label: "CYLINDER ANGLE", value: "45 Degrees" },
      { label: "COMPRESSION RATIO", value: "9.8:1" },
      { label: "FUEL SYSTEM", value: "Dual Linkcarb Velocity Stacks" },
      { label: "VALVE TRAIN", value: "Gear-driven Dual Lift-valves" }
    ]
  },
  {
    id: "v50",
    name: "GRIDRUNNER V-50",
    subtitle: "FORCED INDUCTION SUPERCHARGED MONSTER",
    price: "$24,500.00",
    bgTextLeft: "GR",
    bgTextRight: "D",
    accentColor: "#FF9F1C", // Hot Amber
    valveCoverColor: "#404040", // Stealth Carbon Gray
    hp: 160,
    torque: 148,
    displacement: "2,150 cc",
    cooling: "Hyper-Finned Air Headers",
    boreStroke: "112 mm x 109 mm",
    rpmMax: 8000,
    description: "An absolute powerhouse. Features an oversized 2,150 cc block equipped with a heavy-duty mechanical supercharger tucked inside the V-valley, providing linear boost and brutal high-end acceleration.",
    specs: [
      { label: "ENGINE TYPE", value: "Supercharged V-Twin OHV" },
      { label: "DISPLACEMENT", value: "2,150 cc (131 ci)" },
      { label: "CYLINDER ANGLE", value: "50 Degrees" },
      { label: "COMPRESSION RATIO", value: "12.0:1" },
      { label: "FUEL SYSTEM", value: "Pressure-Fed Hyper-Flo" },
      { label: "VALVE TRAIN", value: "Strengthened Titanium Pushrods" }
    ]
  }
];

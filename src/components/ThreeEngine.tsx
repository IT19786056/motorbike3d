import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  PerspectiveCamera,
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import { Product } from "../types";

export interface EnginePhase {
  head: number; // 0 to 1 -> Hero -> Anatomy : cylinder HEADS open
  piston: number; // 0 to 1 -> Anatomy -> Specs : BARRELS lift, pistons revealed
}

interface EngineProps {
  product: Product;
  phaseRef: React.MutableRefObject<EnginePhase>; // driven by GSAP ScrollTrigger (no React churn)
  isHovered: boolean;
  mousePosition: { x: number; y: number };
  mobile?: boolean; // backdrop mode: pull camera back, disable orbit controls
}

/* ------------------------------------------------------------------ *
 *  KINEMATIC CONSTANTS (a real slider-crank drives the pistons)
 * ------------------------------------------------------------------ */
const CRANK_RADIUS = 0.45; // half the stroke
const ROD_LENGTH = 1.35; // connecting-rod centre distance (keeps TDC at the deck)
const BARREL_LIFT = 1.3; // how far the barrel slides out on phase 2
const HEAD_LIFT = 1.1; // how far the head lifts on phase 1

// Cutaway: the front ~90deg of every barrel/fin is removed so the
// reciprocating piston is ALWAYS visible (a sectioned "split view").
const CUT_START = Math.PI / 4;
const CUT_LEN = Math.PI * 1.5;

/** Slider-crank solution for one bank.
 *  beta = bank tilt; returns wrist-pin height (local Y) + rod swing angle. */
function reciprocate(theta: number, beta: number) {
  const phi = theta - beta;
  const s = Math.sin(phi);
  const y =
    CRANK_RADIUS * Math.cos(phi) +
    Math.sqrt(Math.max(ROD_LENGTH * ROD_LENGTH - CRANK_RADIUS * CRANK_RADIUS * s * s, 1e-4));
  const psi = -Math.asin((CRANK_RADIUS / ROD_LENGTH) * s);
  return { y, psi };
}

function EngineAssembly({
  product,
  phaseRef,
  isHovered,
  mousePosition,
}: Pick<EngineProps, "product" | "phaseRef" | "isHovered" | "mousePosition">) {
  const mainGroupRef = useRef<THREE.Group>(null);
  const crankRef = useRef<THREE.Group>(null);

  const leftRecipRef = useRef<THREE.Group>(null);
  const rightRecipRef = useRef<THREE.Group>(null);
  const leftRodRef = useRef<THREE.Group>(null);
  const rightRodRef = useRef<THREE.Group>(null);

  const leftBarrelRef = useRef<THREE.Group>(null);
  const rightBarrelRef = useRef<THREE.Group>(null);
  const leftHeadRef = useRef<THREE.Group>(null);
  const rightHeadRef = useRef<THREE.Group>(null);
  const intakeRef = useRef<THREE.Group>(null);

  // Smoothed animation state
  const theta = useRef(0);
  const headF = useRef(0);
  const pistonF = useRef(0);

  // Cylinder angle from the product spec
  const halfAngle = useMemo(() => {
    const angleSpec = product.specs.find((s) => s.label === "CYLINDER ANGLE");
    const angleValue = angleSpec ? parseFloat(angleSpec.value) : 90;
    return ((angleValue * Math.PI) / 180) / 2;
  }, [product]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Ease the two scroll phases (GSAP writes the targets into phaseRef)
    const target = phaseRef.current;
    headF.current += (target.head - headF.current) * 0.12;
    pistonF.current += (target.piston - pistonF.current) * 0.12;
    const head = headF.current;
    const piston = pistonF.current;

    // 1. CRANKSHAFT — always turning; revs up a touch under interaction/explode
    const rpm = 2.1 + piston * 2.4 + (isHovered ? 1.0 : 0);
    theta.current += dt * rpm;
    const th = theta.current;
    if (crankRef.current) crankRef.current.rotation.z = th;

    // 2. PISTONS — genuine reciprocating motion via slider-crank
    const L = reciprocate(th, halfAngle);
    const R = reciprocate(th, -halfAngle);
    if (leftRecipRef.current) leftRecipRef.current.position.y = L.y;
    if (rightRecipRef.current) rightRecipRef.current.position.y = R.y;
    if (leftRodRef.current) leftRodRef.current.rotation.z = L.psi;
    if (rightRodRef.current) rightRodRef.current.rotation.z = R.psi;

    // 3. PHASE 1 (head lift) + PHASE 2 (barrel lift) along each bank axis
    const barrelY = BARREL_LIFT * piston;
    const headY = HEAD_LIFT * head + BARREL_LIFT * piston;
    if (leftBarrelRef.current) leftBarrelRef.current.position.y = barrelY;
    if (rightBarrelRef.current) rightBarrelRef.current.position.y = barrelY;
    if (leftHeadRef.current) leftHeadRef.current.position.y = headY;
    if (rightHeadRef.current) rightHeadRef.current.position.y = headY;

    // Intake stack lifts out of the V-valley as things open up
    if (intakeRef.current) {
      intakeRef.current.position.y = 2.0 + head * 0.5 + piston * 0.8;
      intakeRef.current.position.z = 0.6 + piston * 1.5;
    }

    // 4. Presentation: gentle parallax + float; keep the cut facing the camera
    if (mainGroupRef.current) {
      const t = state.clock.getElapsedTime();
      const targetRotY = mousePosition.x * 0.16 + Math.sin(t * 0.5) * 0.05;
      const targetRotX = mousePosition.y * 0.1 + 0.04;
      mainGroupRef.current.rotation.y += (targetRotY - mainGroupRef.current.rotation.y) * 0.05;
      mainGroupRef.current.rotation.x += (targetRotX - mainGroupRef.current.rotation.x) * 0.05;
      mainGroupRef.current.position.y = -0.45 + Math.sin(t * 1.1) * 0.06;
    }
  });

  /* ----------------------------- MATERIALS ----------------------------- */
  const chrome = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#eef3f7",
        roughness: 0.12,
        metalness: 1.0,
        envMapIntensity: 1.6,
      }),
    []
  );
  const castAlu = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#b9bec6",
        roughness: 0.42,
        metalness: 0.85,
        envMapIntensity: 1.1,
      }),
    []
  );
  // Cast aluminium that is visible from inside too (open crankcase)
  const caseAlu = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#a9aeb6",
        roughness: 0.5,
        metalness: 0.82,
        envMapIntensity: 1.0,
        side: THREE.DoubleSide,
      }),
    []
  );
  const machinedAlu = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#dfe3e8",
        roughness: 0.2,
        metalness: 0.9,
        envMapIntensity: 1.3,
        side: THREE.DoubleSide,
      }),
    []
  );
  const darkMetal = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#2a2e35",
        roughness: 0.5,
        metalness: 0.8,
        side: THREE.DoubleSide,
      }),
    []
  );
  const steel = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#9aa1ab",
        roughness: 0.3,
        metalness: 0.95,
        envMapIntensity: 1.2,
      }),
    []
  );
  const brass = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c79a4b",
        roughness: 0.28,
        metalness: 0.9,
      }),
    []
  );
  const paint = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: product.valveCoverColor,
        roughness: 0.28,
        metalness: 0.45,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
        envMapIntensity: 1.0,
      }),
    [product]
  );
  const accent = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: product.accentColor,
        roughness: 0.35,
        metalness: 0.4,
        emissive: new THREE.Color(product.accentColor),
        emissiveIntensity: 0.25,
      }),
    [product]
  );

  /* -------------------- REUSABLE GEOMETRY BUILDERS --------------------- */
  // Sectioned cooling-fin stack for a barrel (front quarter cut away)
  const finStack = (count: number) => {
    const fins = [];
    for (let i = 0; i < count; i++) {
      const f = i / (count - 1);
      const y = 1.0 + f * 1.1;
      const radius = 0.78 - Math.abs(f - 0.5) * 0.12;
      fins.push(
        <group key={i} position={[0, y, 0]}>
          <mesh material={machinedAlu} castShadow>
            <cylinderGeometry args={[radius, radius, 0.04, 40, 1, false, CUT_START, CUT_LEN]} />
          </mesh>
          <mesh position={[0, -0.05, 0]} material={darkMetal}>
            <cylinderGeometry args={[0.6, 0.6, 0.055, 40, 1, true, CUT_START, CUT_LEN]} />
          </mesh>
        </group>
      );
    }
    return fins;
  };

  // A single piston + connecting-rod assembly (rod swings via its own ref)
  const pistonAssembly = (recipRef: React.RefObject<THREE.Group>, rodRef: React.RefObject<THREE.Group>) => (
    <group ref={recipRef}>
      {/* Piston crown */}
      <mesh position={[0, 0.14, 0]} material={steel} castShadow>
        <cylinderGeometry args={[0.46, 0.46, 0.3, 32]} />
      </mesh>
      {/* Domed top */}
      <mesh position={[0, 0.3, 0]} material={steel}>
        <sphereGeometry args={[0.46, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2.4]} />
      </mesh>
      {/* Compression rings */}
      <mesh position={[0, 0.2, 0]} material={chrome}>
        <cylinderGeometry args={[0.475, 0.475, 0.03, 32]} />
      </mesh>
      <mesh position={[0, 0.12, 0]} material={chrome}>
        <cylinderGeometry args={[0.475, 0.475, 0.03, 32]} />
      </mesh>
      {/* Skirt */}
      <mesh position={[0, -0.08, 0]} material={machinedAlu}>
        <cylinderGeometry args={[0.45, 0.44, 0.22, 32]} />
      </mesh>
      {/* Wrist pin */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={steel}>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
      </mesh>

      {/* Connecting rod — pivots at the wrist pin, big-end rides the crankpin */}
      <group ref={rodRef}>
        {/* small-end eye */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={steel}>
          <cylinderGeometry args={[0.13, 0.13, 0.22, 16]} />
        </mesh>
        {/* I-beam shank */}
        <mesh position={[0, -ROD_LENGTH / 2, 0]} material={steel} castShadow>
          <boxGeometry args={[0.16, ROD_LENGTH - 0.2, 0.1]} />
        </mesh>
        <mesh position={[0, -ROD_LENGTH / 2, 0.04]} material={steel}>
          <boxGeometry args={[0.07, ROD_LENGTH - 0.3, 0.16]} />
        </mesh>
        {/* big-end cap around the crankpin */}
        <mesh position={[0, -ROD_LENGTH, 0]} rotation={[Math.PI / 2, 0, 0]} material={steel} castShadow>
          <cylinderGeometry args={[0.27, 0.27, 0.34, 24]} />
        </mesh>
        <mesh position={[0, -ROD_LENGTH, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkMetal}>
          <cylinderGeometry args={[0.18, 0.18, 0.36, 24]} />
        </mesh>
        {/* rod bolts */}
        <mesh position={[0.22, -ROD_LENGTH + 0.18, 0]} material={chrome}>
          <cylinderGeometry args={[0.04, 0.04, 0.12, 8]} />
        </mesh>
        <mesh position={[-0.22, -ROD_LENGTH + 0.18, 0]} material={chrome}>
          <cylinderGeometry args={[0.04, 0.04, 0.12, 8]} />
        </mesh>
      </group>
    </group>
  );

  // The finned barrel + steel bore liner, sectioned for the cutaway
  const barrel = (barrelRef: React.RefObject<THREE.Group>) => (
    <group ref={barrelRef}>
      {/* Bore liner (dark, sectioned) */}
      <mesh position={[0, 1.4, 0]} material={darkMetal}>
        <cylinderGeometry args={[0.5, 0.5, 1.7, 40, 1, true, CUT_START, CUT_LEN]} />
      </mesh>
      {/* Outer sleeve */}
      <mesh position={[0, 1.4, 0]} material={castAlu}>
        <cylinderGeometry args={[0.58, 0.58, 1.62, 40, 1, true, CUT_START, CUT_LEN]} />
      </mesh>
      {finStack(11)}
      {/* Base flange onto the crankcase */}
      <mesh position={[0, 0.95, 0]} material={castAlu} castShadow>
        <cylinderGeometry args={[0.82, 0.86, 0.16, 40, 1, false, CUT_START, CUT_LEN]} />
      </mesh>
      {/* Pushrod tubes tucked to the rear so they don't block the cut */}
      <mesh position={[0.55, 1.5, -0.28]} material={chrome}>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 10]} />
      </mesh>
      <mesh position={[-0.55, 1.5, -0.28]} material={chrome}>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 10]} />
      </mesh>
    </group>
  );

  // Cylinder head + valve cover that lifts away on phase 1
  const head = (headRef: React.RefObject<THREE.Group>) => (
    <group ref={headRef}>
      {/* Head casting */}
      <mesh position={[0, 2.42, 0]} material={castAlu} castShadow>
        <boxGeometry args={[1.15, 0.5, 1.05]} />
      </mesh>
      {/* Combustion-deck underside with two valves (revealed when lifted) */}
      <mesh position={[0, 2.2, 0]} material={darkMetal}>
        <cylinderGeometry args={[0.52, 0.52, 0.06, 32]} />
      </mesh>
      {[-0.22, 0.22].map((x, i) => (
        <group key={i} position={[x, 2.2, 0.18]}>
          <mesh position={[0, 0.02, 0]} material={steel}>
            <cylinderGeometry args={[0.17, 0.17, 0.05, 20]} />
          </mesh>
          <mesh position={[0, 0.25, 0]} material={steel}>
            <cylinderGeometry args={[0.04, 0.04, 0.45, 10]} />
          </mesh>
          {/* valve spring */}
          <mesh position={[0, 0.32, 0]} material={i === 0 ? accent : chrome}>
            <cylinderGeometry args={[0.11, 0.11, 0.3, 14, 1, true]} />
          </mesh>
        </group>
      ))}
      {/* Painted valve cover with clearcoat */}
      <mesh position={[0, 2.78, 0]} material={paint} castShadow>
        <boxGeometry args={[0.96, 0.34, 0.84]} />
      </mesh>
      <mesh position={[0, 2.97, 0]} material={chrome}>
        <boxGeometry args={[1.0, 0.06, 0.9]} />
      </mesh>
      {/* cover bolts */}
      {[[-0.38, 0.32], [0.38, 0.32], [-0.38, -0.32], [0.38, -0.32]].map(([x, z], i) => (
        <mesh key={i} position={[x, 2.97, z]} material={chrome}>
          <cylinderGeometry args={[0.05, 0.05, 0.08, 6]} />
        </mesh>
      ))}
      {/* Spark plug on the side */}
      <mesh position={[0, 2.5, 0.62]} rotation={[Math.PI / 2.4, 0, 0]} material={darkMetal}>
        <cylinderGeometry args={[0.07, 0.09, 0.34, 12]} />
      </mesh>
      <mesh position={[0.02, 2.62, 0.78]} rotation={[Math.PI / 2.4, 0, 0]} material={accent}>
        <cylinderGeometry args={[0.05, 0.05, 0.12, 12]} />
      </mesh>
      {/* Exhaust port stub + chrome header */}
      <mesh position={[0, 2.3, 0.55]} rotation={[Math.PI / 2.6, 0, 0]} material={chrome} castShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.5, 16]} />
      </mesh>
      <mesh position={[0, 1.95, 0.9]} rotation={[Math.PI / 2, 0, 0]} material={chrome}>
        <torusGeometry args={[0.32, 0.16, 12, 20, Math.PI / 1.8]} />
      </mesh>
    </group>
  );

  return (
    <group ref={mainGroupRef} position={[0, -0.45, 0]} scale={1.05}>
      {/* ============ CRANKCASE (open front = sectioned) ============ */}
      <group>
        {/* drum wall surrounding the crank */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={caseAlu} castShadow>
          <cylinderGeometry args={[1.15, 1.15, 0.95, 48, 1, true]} />
        </mesh>
        {/* back wall closes the drum */}
        <mesh position={[0, 0, -0.47]} rotation={[Math.PI / 2, 0, 0]} material={caseAlu}>
          <cylinderGeometry args={[1.15, 1.15, 0.04, 48]} />
        </mesh>
        {/* polished front lip */}
        <mesh position={[0, 0, 0.47]} rotation={[Math.PI / 2, 0, 0]} material={chrome}>
          <torusGeometry args={[1.12, 0.06, 16, 56]} />
        </mesh>
        {/* casing bolts around the front lip */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0.46]}
              rotation={[Math.PI / 2, 0, 0]}
              material={chrome}
            >
              <cylinderGeometry args={[0.045, 0.045, 0.06, 6]} />
            </mesh>
          );
        })}
        {/* oil sump */}
        <mesh position={[0, -1.05, 0]} material={darkMetal} castShadow>
          <boxGeometry args={[1.5, 0.7, 0.85]} />
        </mesh>
        <mesh position={[0, -1.4, 0.2]} rotation={[0.3, 0, 0]} material={chrome}>
          <cylinderGeometry args={[0.12, 0.12, 0.3, 12]} />
        </mesh>
        {/* engine badge */}
        <mesh position={[0, 0, -0.45]} rotation={[Math.PI / 2, 0, 0]} material={accent}>
          <cylinderGeometry args={[0.34, 0.34, 0.04, 8]} />
        </mesh>
      </group>

      {/* ============ CRANKSHAFT (flywheels + crankpin) ============ */}
      <group ref={crankRef}>
        <mesh position={[0, 0, 0.26]} rotation={[Math.PI / 2, 0, 0]} material={steel} castShadow>
          <cylinderGeometry args={[0.72, 0.72, 0.16, 36]} />
        </mesh>
        <mesh position={[0, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]} material={steel} castShadow>
          <cylinderGeometry args={[0.72, 0.72, 0.16, 36]} />
        </mesh>
        {/* counterweight crescents opposite the pin */}
        <mesh position={[0, -0.42, 0.26]} rotation={[Math.PI / 2, 0, 0]} material={darkMetal}>
          <cylinderGeometry args={[0.62, 0.62, 0.18, 24, 1, false, -Math.PI / 2.2, Math.PI / 1.1]} />
        </mesh>
        <mesh position={[0, -0.42, -0.26]} rotation={[Math.PI / 2, 0, 0]} material={darkMetal}>
          <cylinderGeometry args={[0.62, 0.62, 0.18, 24, 1, false, -Math.PI / 2.2, Math.PI / 1.1]} />
        </mesh>
        {/* shared crankpin both rods ride */}
        <mesh position={[0, CRANK_RADIUS, 0]} rotation={[Math.PI / 2, 0, 0]} material={chrome} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.62, 20]} />
        </mesh>
        {/* main journal */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={chrome}>
          <cylinderGeometry args={[0.18, 0.18, 0.62, 20]} />
        </mesh>
      </group>

      {/* ============ LEFT BANK ============ */}
      <group rotation={[0, 0, halfAngle]}>
        {pistonAssembly(leftRecipRef, leftRodRef)}
        {barrel(leftBarrelRef)}
        {head(leftHeadRef)}
      </group>

      {/* ============ RIGHT BANK ============ */}
      <group rotation={[0, 0, -halfAngle]}>
        {pistonAssembly(rightRecipRef, rightRodRef)}
        {barrel(rightBarrelRef)}
        {head(rightHeadRef)}
      </group>

      {/* ============ INTAKE / VELOCITY STACKS in the V-valley ============ */}
      <group ref={intakeRef} position={[0, 2.0, 0.6]}>
        <mesh material={darkMetal} castShadow>
          <boxGeometry args={[0.6, 0.5, 0.55]} />
        </mesh>
        {[-0.5, 0.5].map((x, i) => (
          <group key={i} position={[x, 0.1, 0]} rotation={[0, 0, x > 0 ? -0.5 : 0.5]}>
            <mesh material={chrome} castShadow>
              <cylinderGeometry args={[0.2, 0.16, 0.45, 24]} />
            </mesh>
            <mesh position={[0, 0.26, 0]} material={chrome}>
              <torusGeometry args={[0.2, 0.05, 12, 24]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, -0.1, 0.3]} rotation={[0.4, 0, 0]} material={brass}>
          <cylinderGeometry args={[0.03, 0.03, 0.5, 8]} />
        </mesh>
        <mesh position={[0, 0.32, 0]} material={accent}>
          <boxGeometry args={[0.66, 0.06, 0.5]} />
        </mesh>
      </group>
    </group>
  );
}

export default function ThreeEngine({
  product,
  phaseRef,
  isHovered,
  mousePosition,
  mobile = false,
}: EngineProps) {
  return (
    <div id="three-engine-container" className="w-full h-full relative">
      <Canvas
        className="w-full h-full"
        shadows={!mobile}
        dpr={[1, mobile ? 1.5 : 2]}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.3, mobile ? 11.4 : 9.2]} fov={42} />

        {/* Base studio lighting */}
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[5, 7, 5]}
          intensity={2.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0002}
        />
        <directionalLight position={[-5, -2, 3]} intensity={1.1} color={product.accentColor} />
        <directionalLight position={[0, 4, -7]} intensity={2.2} color="#cfe2ff" />
        <spotLight position={[0, 5, 6]} intensity={1.8} angle={0.5} penumbra={0.9} color="#ffffff" />

        {/* Procedural HDRI-style environment for believable chrome reflections */}
        <Environment key={product.accentColor} resolution={256} frames={1}>
          <Lightformer intensity={3} position={[0, 5, -2]} scale={[10, 6, 1]} color="#ffffff" />
          <Lightformer intensity={1.4} position={[-5, 1, 1]} scale={[3, 8, 1]} color="#9db4ff" />
          <Lightformer intensity={1.4} position={[5, 1, 1]} scale={[3, 8, 1]} color="#ffffff" />
          <Lightformer
            intensity={2}
            position={[0, -3, 2]}
            scale={[8, 3, 1]}
            color={product.accentColor}
          />
        </Environment>

        <EngineAssembly
          product={product}
          phaseRef={phaseRef}
          isHovered={isHovered}
          mousePosition={mousePosition}
        />

        {/* Soft grounding shadow */}
        <ContactShadows
          position={[0, -2.4, 0]}
          opacity={0.4}
          scale={11}
          blur={2.6}
          far={4.5}
          resolution={512}
          color="#000000"
        />

      </Canvas>
    </div>
  );
}

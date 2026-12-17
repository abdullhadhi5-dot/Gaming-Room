import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InteractiveGroup } from './InteractiveGroup';
import {
  createCarbonTexture,
  createWalnutTexture,
  drawMonitorCanvas,
} from './proceduralTextures';
import { useStudioStore } from '../store/useStudioStore';
import { ChairAccent } from '../data/studioCatalog';

interface DeskAndPeripheralsProps {
  activePrimary: string;
  activeSecondary: string;
}

const CHAIR_ACCENT_HEX: Record<ChairAccent, string> = {
  cyan: '#00f0ff',
  purple: '#9d4edd',
  blue: '#3b82f6',
  crimson: '#ef4444',
  emerald: '#10b981',
};

// Curved Monitor Screen + Bezel + Rear Ambilight
const CurvedMonitor: React.FC<{
  position: [number, number, number];
  rotation: [number, number, number];
  screenIndex: 0 | 1 | 2;
  texture: THREE.CanvasTexture;
  glowColor: string;
  glowStrength: number;
  poweredOn: boolean;
}> = ({ position, rotation, texture, glowColor, glowStrength, poweredOn }) => {
  // Cylinder arc facing +Z (viewer)
  const radius = 1.65;
  const arcAngle = 0.42; // ~24 deg curve per 34" monitor
  const height = 0.34;

  return (
    <group position={position} rotation={rotation}>
      {/* Curved Back Chassis */}
      <mesh position={[0, 0, -radius]} rotation={[0, Math.PI, 0]} castShadow>
        <cylinderGeometry args={[radius + 0.012, radius + 0.012, height + 0.022, 28, 1, true, -arcAngle / 2, arcAngle]} />
        <meshStandardMaterial color="#0e1118" roughness={0.35} metalness={0.75} side={THREE.DoubleSide} />
      </mesh>

      {/* Curved Emissive Display Panel */}
      <mesh position={[0, 0, -radius]} rotation={[0, Math.PI, 0]}>
        <cylinderGeometry args={[radius, radius, height, 28, 1, true, -arcAngle / 2 + 0.008, arcAngle - 0.016]} />
        <meshStandardMaterial
          map={texture}
          emissive="#ffffff"
          emissiveMap={texture}
          emissiveIntensity={poweredOn ? 1.15 : 0.05}
          roughness={0.2}
          metalness={0.05}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Rear Ambilight LED Bar */}
      <mesh position={[0, 0, -0.025]}>
        <boxGeometry args={[0.42, 0.022, 0.015]} />
        <meshStandardMaterial
          color={poweredOn ? glowColor : '#151821'}
          emissive={poweredOn ? glowColor : '#000000'}
          emissiveIntensity={poweredOn ? glowStrength * 1.1 : 0}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};

export const DeskAndPeripherals: React.FC<DeskAndPeripheralsProps> = ({
  activePrimary,
  activeSecondary,
}) => {
  const deskMaterial = useStudioStore((s) => s.deskMaterial);
  const chairAccent = useStudioStore((s) => s.chairAccent);
  const chairRotationOffset = useStudioStore((s) => s.chairRotationOffset);
  const spinChair = useStudioStore((s) => s.spinChair);
  const monitorMode = useStudioStore((s) => s.monitorMode);
  const cycleMonitorMode = useStudioStore((s) => s.cycleMonitorMode);
  const pcPoweredOn = useStudioStore((s) => s.pcPoweredOn);
  const showBoomMic = useStudioStore((s) => s.showBoomMic);
  const isDayMode = useStudioStore((s) => s.isDayMode);
  const rgbIntensity = useStudioStore((s) => s.rgbIntensity);

  const carbonTex = useMemo(() => createCarbonTexture(), []);
  const walnutTex = useMemo(() => createWalnutTexture(), []);

  // Create 3 offscreen canvases + CanvasTextures for the triple curved monitors
  const monitorCanvases = useMemo(() => {
    return ([0, 1, 2] as const).map(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 256;
      const ctx = canvas.getContext('2d')!;
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;
      return { canvas, ctx, texture };
    });
  }, []);

  useEffect(() => {
    return () => {
      monitorCanvases.forEach((m) => m.texture.dispose());
    };
  }, [monitorCanvases]);

  const chairGroupRef = useRef<THREE.Group>(null);
  const keyRowsRef = useRef<(THREE.Mesh | null)[]>([]);
  const frameAccumulator = useRef(0);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // Update curved monitor canvases smoothly (~24fps canvas redraw for crisp 60fps scene)
    frameAccumulator.current += delta;
    if (frameAccumulator.current >= 0.04) {
      frameAccumulator.current = 0;
      monitorCanvases.forEach((m, idx) => {
        drawMonitorCanvas(
          m.ctx,
          m.canvas.width,
          m.canvas.height,
          idx as 0 | 1 | 2,
          monitorMode,
          activePrimary,
          activeSecondary,
          t,
          pcPoweredOn
        );
        m.texture.needsUpdate = true;
      });
    }

    // Smoothly interpolate chair rotation when clicked/spun
    if (chairGroupRef.current) {
      const targetRot = Math.PI + chairRotationOffset;
      chairGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        chairGroupRef.current.rotation.y,
        targetRot,
        Math.min(1, delta * 7)
      );
    }

    // Animate keyboard RGB wave across rows
    keyRowsRef.current.forEach((mesh, idx) => {
      if (mesh) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = pcPoweredOn
          ? (isDayMode ? 0.85 : 1.5 * rgbIntensity) * (0.65 + 0.35 * Math.sin(t * 4.0 + idx * 0.8))
          : 0;
      }
    });
  });

  const glowStrength = isDayMode ? 0.85 : 1.65 * rgbIntensity;
  const chairAccentColor = CHAIR_ACCENT_HEX[chairAccent];

  // Desk top appearance by selected material
  const deskProps =
    deskMaterial === 'carbon'
      ? { map: carbonTex, color: '#222631', roughness: 0.38, metalness: 0.35 }
      : deskMaterial === 'walnut'
      ? { map: walnutTex, color: '#4d372b', roughness: 0.55, metalness: 0.08 }
      : { map: null, color: '#0c0e14', roughness: 0.25, metalness: 0.45 };

  return (
    <group>
      {/* ==================== LARGE GAMING DESK ==================== */}
      <InteractiveGroup id="desk">
        {/* Desktop Slab */}
        <mesh position={[0, 0.755, -1.06]} castShadow receiveShadow>
          <boxGeometry args={[2.25, 0.038, 0.88]} />
          <meshStandardMaterial
            map={deskProps.map}
            color={deskProps.color}
            roughness={deskProps.roughness}
            metalness={deskProps.metalness}
          />
        </mesh>

        {/* Under-Desk RGB Diffuser Strip (Front & Back Edge) */}
        <mesh position={[0, 0.733, -1.49]}>
          <boxGeometry args={[2.16, 0.012, 0.018]} />
          <meshStandardMaterial
            color={activePrimary}
            emissive={activePrimary}
            emissiveIntensity={glowStrength * 1.15}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0.733, -0.625]}>
          <boxGeometry args={[2.16, 0.01, 0.012]} />
          <meshStandardMaterial
            color={activeSecondary}
            emissive={activeSecondary}
            emissiveIntensity={glowStrength * 0.8}
            toneMapped={false}
          />
        </mesh>

        {/* Dual Architectural Motorized Steel Legs */}
        {[-0.95, 0.95].map((x, idx) => (
          <group key={idx} position={[x, 0, -1.06]}>
            {/* Vertical Column */}
            <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.08, 0.72, 0.1]} />
              <meshStandardMaterial color="#11141d" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Floor Foot Skis */}
            <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.09, 0.04, 0.72]} />
              <meshStandardMaterial color="#0e1017" metalness={0.85} roughness={0.28} />
            </mesh>
            {/* Top Mounting Bracket */}
            <mesh position={[0, 0.72, 0]}>
              <boxGeometry args={[0.1, 0.03, 0.65]} />
              <meshStandardMaterial color="#141822" metalness={0.75} roughness={0.35} />
            </mesh>
          </group>
        ))}

        {/* Rear Structural Cable Tray Beam */}
        <mesh position={[0, 0.66, -1.35]} castShadow>
          <boxGeometry args={[1.82, 0.06, 0.09]} />
          <meshStandardMaterial color="#10131c" metalness={0.7} roughness={0.4} />
        </mesh>

        {/* Full-Length Extended RGB Desk Mat */}
        <group position={[-0.12, 0.777, -0.9]}>
          <mesh receiveShadow>
            <boxGeometry args={[1.22, 0.006, 0.46]} />
            <meshStandardMaterial color="#0c0e15" roughness={0.88} metalness={0.05} />
          </mesh>
          {/* Neon Perimeter Edge Trim */}
          <mesh position={[0, 0.001, 0.231]}>
            <boxGeometry args={[1.224, 0.005, 0.006]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={glowStrength * 0.9}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0.001, -0.231]}>
            <boxGeometry args={[1.224, 0.005, 0.006]} />
            <meshStandardMaterial
              color={activeSecondary}
              emissive={activeSecondary}
              emissiveIntensity={glowStrength * 0.9}
              toneMapped={false}
            />
          </mesh>
        </group>
      </InteractiveGroup>

      {/* ==================== TRIPLE CURVED GAMING MONITORS ==================== */}
      <InteractiveGroup id="monitors" onInteract={cycleMonitorMode}>
        {/* Pneumatic Triple Monitor Arm Mount */}
        <group position={[-0.12, 0.77, -1.43]}>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.025, 0.028, 0.44, 16]} />
            <meshStandardMaterial color="#171b26" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Articulated Crossbar */}
          <mesh position={[0, 0.36, 0.06]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.015, 0.015, 1.15, 12]} />
            <meshStandardMaterial color="#181d28" metalness={0.85} roughness={0.25} />
          </mesh>
        </group>

        {/* Left Curved Monitor */}
        <CurvedMonitor
          position={[-0.78, 1.15, -1.2]}
          rotation={[0, 0.48, 0]}
          screenIndex={0}
          texture={monitorCanvases[0].texture}
          glowColor={activeSecondary}
          glowStrength={glowStrength}
          poweredOn={pcPoweredOn}
        />

        {/* Center Main Curved Monitor */}
        <CurvedMonitor
          position={[-0.12, 1.15, -1.35]}
          rotation={[0, 0, 0]}
          screenIndex={1}
          texture={monitorCanvases[1].texture}
          glowColor={activePrimary}
          glowStrength={glowStrength}
          poweredOn={pcPoweredOn}
        />

        {/* Right Curved Monitor */}
        <CurvedMonitor
          position={[0.54, 1.15, -1.2]}
          rotation={[0, -0.48, 0]}
          screenIndex={2}
          texture={monitorCanvases[2].texture}
          glowColor={activeSecondary}
          glowStrength={glowStrength}
          poweredOn={pcPoweredOn}
        />
      </InteractiveGroup>

      {/* ==================== MECHANICAL RGB KEYBOARD ==================== */}
      <InteractiveGroup id="keyboard" position={[-0.18, 0.785, -0.88]} rotation={[0.08, 0, 0]}>
        {/* CNC Aluminum Base */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.37, 0.018, 0.14]} />
          <meshStandardMaterial color="#161924" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* RGB Perimeter Underglow Plate */}
        <mesh position={[0, -0.005, 0]}>
          <boxGeometry args={[0.374, 0.008, 0.144]} />
          <meshStandardMaterial
            color={activePrimary}
            emissive={activePrimary}
            emissiveIntensity={pcPoweredOn ? glowStrength * 0.95 : 0}
            toneMapped={false}
          />
        </mesh>
        {/* Diffused Backlight Deck */}
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.35, 0.004, 0.12]} />
          <meshStandardMaterial
            color={activePrimary}
            emissive={activePrimary}
            emissiveIntensity={pcPoweredOn ? glowStrength * 1.1 : 0}
            toneMapped={false}
          />
        </mesh>
        {/* 5 Sculpted Rows of Keycaps */}
        {[0, 1, 2, 3, 4].map((row) => (
          <mesh
            key={row}
            ref={(el) => {
              keyRowsRef.current[row] = el;
            }}
            position={[0, 0.017, -0.044 + row * 0.022]}
            castShadow
          >
            <boxGeometry args={[0.34, 0.011, 0.016]} />
            <meshStandardMaterial
              color="#1c202c"
              emissive={row % 2 === 0 ? activePrimary : activeSecondary}
              emissiveIntensity={pcPoweredOn ? glowStrength * 0.75 : 0}
              roughness={0.45}
              metalness={0.2}
            />
          </mesh>
        ))}
      </InteractiveGroup>

      {/* ==================== WIRELESS GAMING MOUSE & CHARGING DOCK ==================== */}
      <InteractiveGroup id="mouse" position={[0.24, 0.785, -0.87]}>
        {/* Sculpted Mouse Body */}
        <group position={[0, 0.012, 0]} rotation={[0, -0.08, 0]}>
          <mesh scale={[1, 0.62, 1.68]} castShadow>
            <sphereGeometry args={[0.031, 20, 16]} />
            <meshStandardMaterial color="#141822" roughness={0.32} metalness={0.35} />
          </mesh>
          {/* Glowing Scroll Wheel */}
          <mesh position={[0, 0.016, -0.022]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.007, 0.007, 0.006, 16]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={pcPoweredOn ? glowStrength * 1.4 : 0}
              toneMapped={false}
            />
          </mesh>
          {/* Rear Accent Line */}
          <mesh position={[0, 0.014, 0.028]}>
            <boxGeometry args={[0.018, 0.004, 0.012]} />
            <meshStandardMaterial
              color={activeSecondary}
              emissive={activeSecondary}
              emissiveIntensity={pcPoweredOn ? glowStrength : 0}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Magnetic 8KHz RGB Charging Dock */}
        <group position={[0.09, 0.008, -0.09]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.024, 0.028, 0.018, 20]} />
            <meshStandardMaterial color="#12151f" metalness={0.75} roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.006, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.027, 0.0025, 10, 24]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={pcPoweredOn ? glowStrength * 1.2 : 0}
              toneMapped={false}
            />
          </mesh>
        </group>
      </InteractiveGroup>

      {/* ==================== CREATOR AUDIO & ACCESSORIES ==================== */}
      <InteractiveGroup id="accessories">
        {/* Dual Bi-Amped Studio Monitor Speakers (Left & Right) */}
        {[
          { pos: [-1.01, 0.775, -1.25] as [number, number, number], rotY: 0.35 },
          { pos: [0.58, 0.775, -1.35] as [number, number, number], rotY: -0.35 },
        ].map((spk, idx) => (
          <group key={idx} position={spk.pos} rotation={[0, spk.rotY, 0]}>
            {/* Speaker Cabinet */}
            <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.16, 0.26, 0.18]} />
              <meshStandardMaterial color="#12151e" roughness={0.45} metalness={0.35} />
            </mesh>
            {/* Woofer Cone + RGB Halo */}
            <mesh position={[0, 0.09, 0.092]}>
              <cylinderGeometry args={[0.052, 0.04, 0.01, 24]} />
              <meshStandardMaterial color="#1e2230" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.09, 0.093]}>
              <torusGeometry args={[0.055, 0.004, 10, 28]} />
              <meshStandardMaterial
                color={activePrimary}
                emissive={activePrimary}
                emissiveIntensity={pcPoweredOn ? glowStrength * 0.9 : 0}
                toneMapped={false}
              />
            </mesh>
            {/* Tweeter Dome */}
            <mesh position={[0, 0.195, 0.092]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.008, 20]} />
              <meshStandardMaterial color="#272c3d" metalness={0.7} roughness={0.2} />
            </mesh>
          </group>
        ))}

        {/* RGB Headset Stand + Planar Magnetic Gaming Headset (Left Desk) */}
        <group position={[-0.86, 0.775, -0.82]} rotation={[0, 0.4, 0]}>
          {/* Base */}
          <mesh position={[0, 0.01, 0]} castShadow>
            <cylinderGeometry args={[0.065, 0.072, 0.02, 24]} />
            <meshStandardMaterial color="#121621" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.004, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.07, 0.003, 10, 28]} />
            <meshStandardMaterial
              color={activeSecondary}
              emissive={activeSecondary}
              emissiveIntensity={pcPoweredOn ? glowStrength * 1.15 : 0}
              toneMapped={false}
            />
          </mesh>
          {/* Stand Pillar */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.009, 0.011, 0.25, 12]} />
            <meshStandardMaterial color="#1c2130" metalness={0.85} roughness={0.2} />
          </mesh>
          {/* Headset Arc + Earcups */}
          <mesh position={[0, 0.24, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.085, 0.012, 12, 24, Math.PI]} />
            <meshStandardMaterial color="#1a1f2c" roughness={0.4} metalness={0.5} />
          </mesh>
          {[-0.082, 0.082].map((zOff, i) => (
            <group key={i} position={[0, 0.175, zOff]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.042, 0.042, 0.032, 20]} />
                <meshStandardMaterial color="#161a24" roughness={0.35} metalness={0.55} />
              </mesh>
              <mesh position={[0, 0, zOff > 0 ? 0.018 : -0.018]}>
                <torusGeometry args={[0.032, 0.003, 10, 24]} />
                <meshStandardMaterial
                  color={activePrimary}
                  emissive={activePrimary}
                  emissiveIntensity={pcPoweredOn ? glowStrength * 1.1 : 0}
                  toneMapped={false}
                />
              </mesh>
            </group>
          ))}
        </group>

        {/* Pro Wireless Controller on Illuminated Cradle */}
        <group position={[-0.64, 0.785, -0.76]} rotation={[0, 0.25, 0]}>
          <mesh position={[0, 0.015, 0]} castShadow>
            <boxGeometry args={[0.08, 0.025, 0.06]} />
            <meshStandardMaterial color="#11141e" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.042, 0]} rotation={[-0.3, 0, 0]} castShadow>
            <boxGeometry args={[0.14, 0.038, 0.085]} />
            <meshStandardMaterial color="#1e2330" roughness={0.35} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.062, -0.01]}>
            <boxGeometry args={[0.035, 0.006, 0.01]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={pcPoweredOn ? glowStrength : 0}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Articulated Studio Boom Arm + Condenser Microphone */}
        {showBoomMic && (
          <group position={[-0.92, 0.775, -1.06]}>
            {/* Desk Clamp */}
            <mesh position={[0, 0.03, 0]} castShadow>
              <cylinderGeometry args={[0.022, 0.022, 0.06, 16]} />
              <meshStandardMaterial color="#141822" metalness={0.85} roughness={0.25} />
            </mesh>
            {/* Lower Boom Segment */}
            <mesh position={[0.16, 0.16, 0.12]} rotation={[0.5, 0, -0.88]} castShadow>
              <boxGeometry args={[0.022, 0.42, 0.022]} />
              <meshStandardMaterial color="#181c28" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Upper Boom Segment */}
            <mesh position={[0.42, 0.28, 0.22]} rotation={[0.3, 0, -1.4]} castShadow>
              <boxGeometry args={[0.018, 0.34, 0.018]} />
              <meshStandardMaterial color="#181c28" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Condenser Mic Body */}
            <group position={[0.57, 0.26, 0.28]} rotation={[0.35, 0, 0.2]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.11, 20]} />
                <meshStandardMaterial color="#12151d" metalness={0.85} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.015, 0]}>
                <torusGeometry args={[0.025, 0.0025, 8, 24]} />
                <meshStandardMaterial
                  color={activePrimary}
                  emissive={activePrimary}
                  emissiveIntensity={pcPoweredOn ? glowStrength * 1.2 : 0}
                  toneMapped={false}
                />
              </mesh>
            </group>
          </group>
        )}
      </InteractiveGroup>

      {/* ==================== PREMIUM ERGONOMIC GAMING CHAIR ==================== */}
      <InteractiveGroup id="chair" position={[-0.08, 0, 0.02]} onInteract={spinChair}>
        <group ref={chairGroupRef} rotation={[0, Math.PI, 0]}>
          {/* 5-Star Cast Aluminum Wheelbase & Casters */}
          <mesh position={[0, 0.085, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.045, 0.045, 16]} />
            <meshStandardMaterial color="#161a24" metalness={0.85} roughness={0.25} />
          </mesh>
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 5;
            const lx = Math.cos(angle) * 0.17;
            const lz = Math.sin(angle) * 0.17;
            return (
              <group key={i}>
                <mesh position={[lx, 0.068, lz]} rotation={[0, -angle, 0]} castShadow>
                  <boxGeometry args={[0.32, 0.024, 0.035]} />
                  <meshStandardMaterial color="#181c26" metalness={0.85} roughness={0.25} />
                </mesh>
                {/* Caster Wheel */}
                <mesh
                  position={[Math.cos(angle) * 0.31, 0.032, Math.sin(angle) * 0.31]}
                  rotation={[0, -angle + Math.PI / 2, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.03, 0.03, 0.024, 16]} />
                  <meshStandardMaterial color="#0e1017" roughness={0.5} metalness={0.4} />
                </mesh>
              </group>
            );
          })}

          {/* Pneumatic Gas Lift Cylinder */}
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.028, 0.032, 0.32, 16]} />
            <meshStandardMaterial color="#252a38" metalness={0.9} roughness={0.18} />
          </mesh>

          {/* Seat Base + Contoured Racing Bolsters */}
          <group position={[0, 0.45, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.5, 0.085, 0.48]} />
              <meshStandardMaterial color="#151821" roughness={0.65} metalness={0.15} />
            </mesh>
            {/* Left & Right Thigh Bolsters */}
            {[-0.24, 0.24].map((xOff, i) => (
              <mesh key={i} position={[xOff, 0.04, 0.02]} rotation={[0, 0, xOff < 0 ? -0.25 : 0.25]} castShadow>
                <boxGeometry args={[0.075, 0.065, 0.46]} />
                <meshStandardMaterial color="#1a1e29" roughness={0.6} metalness={0.15} />
              </mesh>
            ))}
            {/* Seat Side Accent Trim */}
            {[-0.275, 0.275].map((xOff, i) => (
              <mesh key={i} position={[xOff, 0.01, 0.02]}>
                <boxGeometry args={[0.012, 0.02, 0.4]} />
                <meshStandardMaterial
                  color={chairAccentColor}
                  emissive={chairAccentColor}
                  emissiveIntensity={glowStrength * 0.65}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>

          {/* 4D Ergonomic Armrests */}
          {[-0.31, 0.31].map((xOff, i) => (
            <group key={i} position={[xOff, 0.56, 0.02]}>
              <mesh position={[0, -0.07, 0]} castShadow>
                <boxGeometry args={[0.032, 0.16, 0.045]} />
                <meshStandardMaterial color="#181c26" metalness={0.85} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.025, 0.02]} castShadow>
                <boxGeometry args={[0.085, 0.03, 0.25]} />
                <meshStandardMaterial color="#1b202c" roughness={0.5} metalness={0.2} />
              </mesh>
            </group>
          ))}

          {/* Reclined Backrest Spine + Carbon Shell + Lumbar & Headrest */}
          <group position={[0, 0.88, -0.24]} rotation={[-0.14, 0, 0]}>
            {/* Main Backrest Cushion */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.46, 0.78, 0.085]} />
              <meshStandardMaterial color="#141720" roughness={0.68} metalness={0.12} />
            </mesh>
            {/* Carbon Weave Rear Backplate */}
            <mesh position={[0, 0, -0.048]} castShadow>
              <boxGeometry args={[0.44, 0.75, 0.015]} />
              <meshStandardMaterial map={carbonTex} color="#282d3a" roughness={0.35} metalness={0.4} />
            </mesh>
            {/* Shoulder Wing Bolsters */}
            {[-0.24, 0.24].map((xOff, i) => (
              <mesh
                key={i}
                position={[xOff, 0.1, 0.04]}
                rotation={[0, xOff < 0 ? 0.3 : -0.3, 0]}
                castShadow
              >
                <boxGeometry args={[0.075, 0.54, 0.065]} />
                <meshStandardMaterial color="#191d28" roughness={0.6} metalness={0.15} />
              </mesh>
            ))}
            {/* Luminous Side Piping */}
            {[-0.235, 0.235].map((xOff, i) => (
              <mesh key={i} position={[xOff, 0.02, 0.042]}>
                <boxGeometry args={[0.012, 0.68, 0.012]} />
                <meshStandardMaterial
                  color={chairAccentColor}
                  emissive={chairAccentColor}
                  emissiveIntensity={glowStrength * 0.7}
                  toneMapped={false}
                />
              </mesh>
            ))}
            {/* Lumbar Cushion */}
            <mesh position={[0, -0.2, 0.065]} castShadow>
              <boxGeometry args={[0.3, 0.14, 0.055]} />
              <meshStandardMaterial color="#1c212e" roughness={0.7} />
            </mesh>
            {/* Magnetic Headrest Pillow */}
            <mesh position={[0, 0.34, 0.06]} castShadow>
              <boxGeometry args={[0.25, 0.12, 0.055]} />
              <meshStandardMaterial color="#1c212e" roughness={0.7} />
            </mesh>
            {/* NEXUS Crest Accent on Headrest */}
            <mesh position={[0, 0.34, 0.09]}>
              <boxGeometry args={[0.06, 0.012, 0.005]} />
              <meshStandardMaterial
                color={chairAccentColor}
                emissive={chairAccentColor}
                emissiveIntensity={glowStrength}
                toneMapped={false}
              />
            </mesh>
          </group>
        </group>
      </InteractiveGroup>
    </group>
  );
};

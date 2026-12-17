import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InteractiveGroup } from './InteractiveGroup';
import { createFloorTexture, createPosterTexture, createWalnutTexture } from './proceduralTextures';
import { useStudioStore } from '../store/useStudioStore';

interface RoomArchitectureProps {
  activePrimary: string;
  activeSecondary: string;
}

export const RoomArchitecture: React.FC<RoomArchitectureProps> = ({
  activePrimary,
  activeSecondary,
}) => {
  const isDayMode = useStudioStore((s) => s.isDayMode);
  const rgbIntensity = useStudioStore((s) => s.rgbIntensity);
  const showCollectibles = useStudioStore((s) => s.showCollectibles);
  const showNeonWall = useStudioStore((s) => s.showNeonWall);

  const floorTex = useMemo(() => createFloorTexture(), []);
  const walnutTex = useMemo(() => createWalnutTexture(), []);
  const posterTex0 = useMemo(
    () => createPosterTexture(0, activePrimary, activeSecondary),
    [activePrimary, activeSecondary]
  );
  const posterTex1 = useMemo(
    () => createPosterTexture(1, activePrimary, activeSecondary),
    [activePrimary, activeSecondary]
  );
  const posterTex2 = useMemo(
    () => createPosterTexture(2, activePrimary, activeSecondary),
    [activePrimary, activeSecondary]
  );

  const coreCrystalRef = useRef<THREE.Mesh>(null);
  const hexGroupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreCrystalRef.current) {
      coreCrystalRef.current.rotation.y = t * 0.9;
      coreCrystalRef.current.position.y = 1.62 + Math.sin(t * 2.2) * 0.025;
    }
    if (hexGroupRef.current) {
      hexGroupRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && mat.emissiveIntensity !== undefined) {
          mat.emissiveIntensity =
            (isDayMode ? 0.8 : 1.5 * rgbIntensity) * (0.75 + 0.25 * Math.sin(t * 2.2 + idx * 0.7));
        }
      });
    }
  });

  // Wall color responds cleanly to Day/Night mode
  const wallColor = isDayMode ? '#222736' : '#11131b';
  const trimColor = isDayMode ? '#2c3242' : '#171a24';

  // Acoustic pyramid grid positions on back wall (left and right flanks)
  const pyramidPositions = useMemo(() => {
    const pts: [number, number][] = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        pts.push([-2.7 + col * 0.24, 1.05 + row * 0.24]);
        pts.push([1.74 + col * 0.24, 1.05 + row * 0.24]);
      }
    }
    return pts;
  }, []);

  // Hexagonal neon tiles above monitors on back wall
  const hexTiles: { pos: [number, number, number]; primary: boolean }[] = [
    { pos: [-0.42, 2.22, -2.53], primary: true },
    { pos: [-0.14, 2.38, -2.53], primary: false },
    { pos: [0.14, 2.22, -2.53], primary: true },
    { pos: [0.42, 2.38, -2.53], primary: false },
    { pos: [-0.14, 2.06, -2.53], primary: false },
    { pos: [0.42, 2.06, -2.53], primary: true },
  ];

  const glowStrength = isDayMode ? 0.9 : 1.9 * rgbIntensity;

  return (
    <group>
      {/* FLOOR */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[6.8, 5.8]} />
        <meshStandardMaterial
          map={floorTex}
          color={isDayMode ? '#262b38' : '#161922'}
          roughness={0.42}
          metalness={0.25}
        />
      </mesh>

      {/* LUXURY STUDIO RUG UNDER DESK & CHAIR */}
      <group position={[0, 0.008, -0.35]}>
        <mesh receiveShadow>
          <boxGeometry args={[3.1, 0.014, 2.25]} />
          <meshStandardMaterial color="#0b0d14" roughness={0.92} metalness={0.05} />
        </mesh>
        {/* Subtle glowing edge border around rug */}
        <mesh position={[0, 0.003, 1.13]}>
          <boxGeometry args={[3.12, 0.008, 0.015]} />
          <meshStandardMaterial
            color={activePrimary}
            emissive={activePrimary}
            emissiveIntensity={glowStrength * 0.65}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-1.555, 0.003, 0]}>
          <boxGeometry args={[0.015, 0.008, 2.26]} />
          <meshStandardMaterial
            color={activeSecondary}
            emissive={activeSecondary}
            emissiveIntensity={glowStrength * 0.5}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[1.555, 0.003, 0]}>
          <boxGeometry args={[0.015, 0.008, 2.26]} />
          <meshStandardMaterial
            color={activeSecondary}
            emissive={activeSecondary}
            emissiveIntensity={glowStrength * 0.5}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* MAIN STRUCTURAL WALLS (Back & Left are solid architectural walls; Right & Front use FrontSide inward so 360 orbit never occludes!) */}
      {/* Back Wall */}
      <mesh position={[0, 1.55, -2.6]} receiveShadow>
        <boxGeometry args={[6.8, 3.1, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} metalness={0.08} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-3.33, 1.55, 0.3]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[5.8, 3.1, 0.14]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} metalness={0.08} />
      </mesh>

      {/* Right Wall (Inward single-sided + Architectural Window Louvers) */}
      <group position={[3.3, 1.55, 0.3]}>
        <mesh rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <planeGeometry args={[5.8, 3.1]} />
          <meshStandardMaterial color={wallColor} roughness={0.85} side={THREE.FrontSide} />
        </mesh>
        {/* Architectural Window Frame with Slatted Blinds (shines in Day Mode!) */}
        <group position={[-0.03, 0.25, -0.3]}>
          <mesh rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.3, 1.65]} />
            <meshStandardMaterial
              color={isDayMode ? '#dff1ff' : '#080c16'}
              emissive={isDayMode ? '#cbe8ff' : '#0a1020'}
              emissiveIntensity={isDayMode ? 2.2 : 0.25}
              toneMapped={false}
            />
          </mesh>
          {/* Louvered Window Slats */}
          {Array.from({ length: 9 }).map((_, idx) => (
            <mesh
              key={idx}
              position={[-0.03, -0.68 + idx * 0.17, 0]}
              rotation={[0, 0, isDayMode ? 0.35 : 0.05]}
            >
              <boxGeometry args={[0.04, 0.08, 2.28]} />
              <meshStandardMaterial color="#12151f" roughness={0.5} metalness={0.5} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Front Wall (Single-sided inward so camera outside +Z sees right in!) */}
      <mesh position={[0, 1.55, 3.18]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[6.8, 3.1]} />
        <meshStandardMaterial color={wallColor} roughness={0.85} side={THREE.FrontSide} />
      </mesh>

      {/* Baseboard & Ceiling Crown Moldings */}
      <mesh position={[0, 0.06, -2.51]}>
        <boxGeometry args={[6.6, 0.12, 0.04]} />
        <meshStandardMaterial color={trimColor} roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[-3.24, 0.06, 0.3]}>
        <boxGeometry args={[0.04, 0.12, 5.7]} />
        <meshStandardMaterial color={trimColor} roughness={0.5} metalness={0.4} />
      </mesh>

      {/* CEILING + RGB LED CEILING CHANNELS */}
      <InteractiveGroup id="ceiling-lights">
        {/* Inward-facing ceiling plane */}
        <mesh position={[0, 3.08, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6.8, 5.8]} />
          <meshStandardMaterial color="#0b0d14" roughness={0.85} side={THREE.FrontSide} />
        </mesh>

        {/* Recessed Coffered Ceiling Frame & RGB LED Channels */}
        <group position={[0, 3.03, -0.3]}>
          {/* Outer Rectangular LED Track */}
          <mesh position={[0, 0, -1.55]}>
            <boxGeometry args={[4.4, 0.035, 0.05]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={glowStrength * 1.15}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, 0, 1.55]}>
            <boxGeometry args={[4.4, 0.035, 0.05]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={glowStrength * 1.15}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[-2.2, 0, 0]}>
            <boxGeometry args={[0.05, 0.035, 3.15]} />
            <meshStandardMaterial
              color={activeSecondary}
              emissive={activeSecondary}
              emissiveIntensity={glowStrength * 1.15}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[2.2, 0, 0]}>
            <boxGeometry args={[0.05, 0.035, 3.15]} />
            <meshStandardMaterial
              color={activeSecondary}
              emissive={activeSecondary}
              emissiveIntensity={glowStrength * 1.15}
              toneMapped={false}
            />
          </mesh>

          {/* Inner Diagonal / Linear Ceiling Light Bars */}
          <mesh position={[-0.9, 0, -0.4]}>
            <boxGeometry args={[0.04, 0.03, 1.7]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={glowStrength}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0.9, 0, -0.4]}>
            <boxGeometry args={[0.04, 0.03, 1.7]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={glowStrength}
              toneMapped={false}
            />
          </mesh>
        </group>
      </InteractiveGroup>

      {/* ACOUSTIC WALL PANELS & ARCHITECTURAL WOOD SLATS */}
      <InteractiveGroup id="acoustic-panels">
        {/* Vertical Slatted Dark Wood Diffuser Behind Center Monitors */}
        <group position={[0, 1.45, -2.51]}>
          {Array.from({ length: 24 }).map((_, i) => (
            <mesh key={i} position={[-1.38 + i * 0.12, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.055, 2.25, 0.045]} />
              <meshStandardMaterial map={walnutTex} color="#2c221d" roughness={0.65} metalness={0.1} />
            </mesh>
          ))}
        </group>

        {/* Left & Right Pyramid Acoustic Foam Tiles on Back Wall */}
        {pyramidPositions.map(([x, y], idx) => (
          <mesh
            key={`pyr-${idx}`}
            position={[x, y, -2.51]}
            rotation={[Math.PI / 2, Math.PI / 4, 0]}
            castShadow
            receiveShadow
          >
            <coneGeometry args={[0.145, 0.08, 4]} />
            <meshStandardMaterial color="#181b24" roughness={0.95} metalness={0.02} />
          </mesh>
        ))}

        {/* Acoustic Panel Column on Left Wall */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 3 }).map((__, col) => (
            <mesh
              key={`lpyr-${row}-${col}`}
              position={[-3.24, 1.05 + row * 0.25, 0.95 + col * 0.25]}
              rotation={[0, Math.PI / 4, -Math.PI / 2]}
              castShadow
              receiveShadow
            >
              <coneGeometry args={[0.15, 0.08, 4]} />
              <meshStandardMaterial color="#171a23" roughness={0.95} metalness={0.02} />
            </mesh>
          ))
        )}
      </InteractiveGroup>

      {/* NEON WALL DECORATIONS & HEXAGONAL TILES */}
      {showNeonWall && (
        <InteractiveGroup id="neon-wall">
          {/* Glowing Hexagonal Wall Tiles */}
          <group ref={hexGroupRef}>
            {hexTiles.map((tile, idx) => {
              const c = tile.primary ? activePrimary : activeSecondary;
              return (
                <mesh key={idx} position={tile.pos} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.14, 0.14, 0.025, 6]} />
                  <meshStandardMaterial
                    color="#0d1018"
                    emissive={c}
                    emissiveIntensity={glowStrength * 0.9}
                    roughness={0.25}
                    toneMapped={false}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Neon Wall Accent Light Bars Flanking Center Slat Panel */}
          <mesh position={[-1.46, 1.55, -2.49]}>
            <boxGeometry args={[0.024, 1.85, 0.024]} />
            <meshStandardMaterial
              color={activePrimary}
              emissive={activePrimary}
              emissiveIntensity={glowStrength * 1.3}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[1.46, 1.55, -2.49]}>
            <boxGeometry args={[0.024, 1.85, 0.024]} />
            <meshStandardMaterial
              color={activeSecondary}
              emissive={activeSecondary}
              emissiveIntensity={glowStrength * 1.3}
              toneMapped={false}
            />
          </mesh>

          {/* Neon Cyber Emblem Ring on Left Wall */}
          <group position={[-3.23, 2.28, -0.5]} rotation={[0, Math.PI / 2, 0]}>
            <mesh>
              <torusGeometry args={[0.32, 0.015, 16, 48]} />
              <meshStandardMaterial
                color={activePrimary}
                emissive={activePrimary}
                emissiveIntensity={glowStrength * 1.2}
                toneMapped={false}
              />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <torusGeometry args={[0.2, 0.012, 16, 4]} />
              <meshStandardMaterial
                color={activeSecondary}
                emissive={activeSecondary}
                emissiveIntensity={glowStrength * 1.2}
                toneMapped={false}
              />
            </mesh>
          </group>
        </InteractiveGroup>
      )}

      {/* FLOATING SHELVES, COLLECTIBLES & GAMING POSTERS */}
      <InteractiveGroup id="shelves-posters">
        {/* Back Wall Left & Right Framed Gaming Posters */}
        {[
          { pos: [-2.22, 2.25, -2.51] as [number, number, number], rot: [0, 0, 0] as [number, number, number], tex: posterTex0 },
          { pos: [2.22, 2.25, -2.51] as [number, number, number], rot: [0, 0, 0] as [number, number, number], tex: posterTex1 },
          { pos: [-3.23, 1.72, 0.15] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number], tex: posterTex2 },
        ].map((p, idx) => (
          <group key={idx} position={p.pos} rotation={p.rot}>
            {/* Matte Black Aluminum Frame */}
            <mesh castShadow>
              <boxGeometry args={[0.62, 0.82, 0.035]} />
              <meshStandardMaterial color="#0b0d12" roughness={0.35} metalness={0.7} />
            </mesh>
            {/* Poster Print Canvas */}
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.56, 0.76]} />
              <meshStandardMaterial
                map={p.tex}
                emissive="#ffffff"
                emissiveMap={p.tex}
                emissiveIntensity={isDayMode ? 0.18 : 0.45}
                roughness={0.4}
              />
            </mesh>
            {/* Backlit Frame Halo */}
            <mesh position={[0, 0, -0.008]}>
              <planeGeometry args={[0.66, 0.86]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? activePrimary : activeSecondary}
                emissive={idx % 2 === 0 ? activePrimary : activeSecondary}
                emissiveIntensity={glowStrength * 0.55}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

        {/* Two Illuminated Floating Shelves on Left Wall */}
        {[
          { y: 1.46, z: -1.35, width: 1.25 },
          { y: 1.98, z: -1.55, width: 1.05 },
        ].map((shelf, idx) => (
          <group key={idx} position={[-3.12, shelf.y, shelf.z]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.28, 0.036, shelf.width]} />
              <meshStandardMaterial color="#151821" roughness={0.3} metalness={0.65} />
            </mesh>
            {/* Concealed LED Under-Glow Strip */}
            <mesh position={[0.11, -0.02, 0]}>
              <boxGeometry args={[0.02, 0.01, shelf.width - 0.08]} />
              <meshStandardMaterial
                color={idx === 0 ? activePrimary : activeSecondary}
                emissive={idx === 0 ? activePrimary : activeSecondary}
                emissiveIntensity={glowStrength}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

        {/* Collectibles on Floating Shelves */}
        {showCollectibles && (
          <group>
            {/* Floating Levitating Energy Core Crystal (Lower Shelf) */}
            <mesh ref={coreCrystalRef} position={[-3.12, 1.62, -1.55]} castShadow>
              <octahedronGeometry args={[0.085, 0]} />
              <meshStandardMaterial
                color={activePrimary}
                emissive={activePrimary}
                emissiveIntensity={glowStrength * 1.15}
                roughness={0.15}
                metalness={0.4}
                toneMapped={false}
              />
            </mesh>
            {/* Pedestal Base */}
            <mesh position={[-3.12, 1.5, -1.55]}>
              <cylinderGeometry args={[0.07, 0.08, 0.035, 16]} />
              <meshStandardMaterial color="#11131a" metalness={0.8} roughness={0.25} />
            </mesh>

            {/* Cyber Helmet / Visor Collectible Bust (Lower Shelf) */}
            <group position={[-3.12, 1.59, -1.05]} rotation={[0, Math.PI / 2, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.1, 20, 20]} />
                <meshStandardMaterial color="#1c202c" metalness={0.75} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.01, 0.085]}>
                <boxGeometry args={[0.15, 0.045, 0.04]} />
                <meshStandardMaterial
                  color={activeSecondary}
                  emissive={activeSecondary}
                  emissiveIntensity={glowStrength}
                  toneMapped={false}
                />
              </mesh>
              <mesh position={[0, -0.1, 0]}>
                <cylinderGeometry args={[0.04, 0.065, 0.04, 16]} />
                <meshStandardMaterial color="#0d0f15" metalness={0.7} roughness={0.3} />
              </mesh>
            </group>

            {/* Championship Trophy & Mini Collectible Cubes (Upper Shelf) */}
            <group position={[-3.12, 2.08, -1.3]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.055, 0.025, 0.14, 12]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.15} />
              </mesh>
              <mesh position={[0, 0.09, 0]}>
                <sphereGeometry args={[0.045, 16, 16]} />
                <meshStandardMaterial
                  color={activePrimary}
                  emissive={activePrimary}
                  emissiveIntensity={glowStrength}
                  toneMapped={false}
                />
              </mesh>
            </group>

            {/* Neon Sculptural Bookends / Art Blocks (Upper Shelf) */}
            <mesh position={[-3.12, 2.07, -1.78]} rotation={[0.15, 0.3, 0]} castShadow>
              <boxGeometry args={[0.12, 0.14, 0.12]} />
              <meshStandardMaterial color="#161923" roughness={0.3} metalness={0.6} />
            </mesh>
          </group>
        )}
      </InteractiveGroup>
    </group>
  );
};

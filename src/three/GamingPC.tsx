import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { InteractiveGroup } from './InteractiveGroup';
import { useStudioStore } from '../store/useStudioStore';

interface GamingPCProps {
  activePrimary: string;
  activeSecondary: string;
}

const CaseFan: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  poweredOn: boolean;
  fanBoost: boolean;
  glowStrength: number;
}> = ({ position, rotation = [0, 0, 0], color, poweredOn, fanBoost, glowStrength }) => {
  const bladesRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (bladesRef.current && poweredOn) {
      bladesRef.current.rotation.z -= delta * (fanBoost ? 18 : 7.5);
    }
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Fan Shroud Ring */}
      <mesh>
        <torusGeometry args={[0.052, 0.007, 10, 28]} />
        <meshStandardMaterial
          color={poweredOn ? color : '#1b1f2a'}
          emissive={poweredOn ? color : '#000000'}
          emissiveIntensity={poweredOn ? glowStrength * 1.15 : 0}
          toneMapped={false}
        />
      </mesh>
      {/* Spinning Blades */}
      <group ref={bladesRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.014, 16]} />
          <meshStandardMaterial color="#161923" metalness={0.7} roughness={0.3} />
        </mesh>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh
            key={i}
            rotation={[0.4, 0, (i * Math.PI * 2) / 7]}
            position={[
              Math.cos((i * Math.PI * 2) / 7) * 0.028,
              Math.sin((i * Math.PI * 2) / 7) * 0.028,
              0,
            ]}
          >
            <boxGeometry args={[0.032, 0.012, 0.003]} />
            <meshStandardMaterial
              color="#d8e0ef"
              emissive={poweredOn ? color : '#000000'}
              emissiveIntensity={poweredOn ? glowStrength * 0.3 : 0}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const GamingPC: React.FC<GamingPCProps> = ({ activePrimary, activeSecondary }) => {
  const pcPoweredOn = useStudioStore((s) => s.pcPoweredOn);
  const fanBoost = useStudioStore((s) => s.fanBoost);
  const rgbIntensity = useStudioStore((s) => s.rgbIntensity);

  const ramRefs = useRef<(THREE.Mesh | null)[]>([]);

  const glowStrength = pcPoweredOn ? 1.45 * rgbIntensity : 0;

  // Curved AIO liquid cooling tubes
  const tubeGeo1 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.01, 0.27, -0.02),
      new THREE.Vector3(-0.04, 0.32, 0.03),
      new THREE.Vector3(-0.05, 0.4, 0.07),
      new THREE.Vector3(0.0, 0.44, 0.1),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.007, 10, false);
  }, []);

  const tubeGeo2 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.01, 0.25, -0.04),
      new THREE.Vector3(-0.035, 0.3, 0.01),
      new THREE.Vector3(-0.04, 0.39, 0.05),
      new THREE.Vector3(0.01, 0.44, 0.08),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.007, 10, false);
  }, []);

  useFrame(({ clock }) => {
    if (!pcPoweredOn) return;
    const t = clock.getElapsedTime();
    ramRefs.current.forEach((mesh, idx) => {
      if (mesh) {
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = glowStrength * (0.7 + 0.45 * Math.sin(t * 4.5 + idx * 0.9));
      }
    });
  });

  return (
    <InteractiveGroup id="gaming-pc" position={[0.84, 0.775, -1.04]} rotation={[0, -0.34, 0]}>
      {/* Rubberized Machined Case Feet */}
      {[
        [-0.1, 0.01, -0.19],
        [0.1, 0.01, -0.19],
        [-0.1, 0.01, 0.19],
        [0.1, 0.01, 0.19],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.02, 0.022, 0.02, 16]} />
          <meshStandardMaterial color="#101218" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Main Chassis Frame (Bottom, Top, Back, Right Solid Spine) */}
      <mesh position={[0, 0.032, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 0.025, 0.46]} />
        <meshStandardMaterial color="#10131c" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.488, 0]} castShadow>
        <boxGeometry args={[0.25, 0.024, 0.46]} />
        <meshStandardMaterial color="#10131c" metalness={0.75} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.26, -0.22]} castShadow>
        <boxGeometry args={[0.25, 0.44, 0.022]} />
        <meshStandardMaterial color="#0d1017" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh position={[0.114, 0.26, 0]} castShadow>
        <boxGeometry args={[0.022, 0.44, 0.44]} />
        <meshStandardMaterial color="#0d1017" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* PSU Shroud Chamber */}
      <mesh position={[0, 0.085, 0]}>
        <boxGeometry args={[0.21, 0.09, 0.42]} />
        <meshStandardMaterial color="#121621" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* PSU Illuminated Badge */}
      <mesh position={[-0.107, 0.085, 0.04]}>
        <boxGeometry args={[0.005, 0.022, 0.14]} />
        <meshStandardMaterial
          color={pcPoweredOn ? activePrimary : '#1a1d26'}
          emissive={pcPoweredOn ? activePrimary : '#000000'}
          emissiveIntensity={glowStrength * 1.1}
          toneMapped={false}
        />
      </mesh>

      {/* Motherboard Backplate */}
      <mesh position={[0.055, 0.29, -0.04]}>
        <boxGeometry args={[0.015, 0.29, 0.25]} />
        <meshStandardMaterial color="#11141e" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* CPU AIO Pump Block (Infinity Mirror RGB) */}
      <group position={[0.025, 0.28, -0.04]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.036, 0.036, 0.035, 24]} />
          <meshStandardMaterial color="#141824" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.019, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <ringGeometry args={[0.018, 0.029, 24]} />
          <meshStandardMaterial
            color={pcPoweredOn ? activePrimary : '#1c202c'}
            emissive={pcPoweredOn ? activePrimary : '#000000'}
            emissiveIntensity={glowStrength * 1.4}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* AIO Liquid Cooling Tubes */}
      <mesh geometry={tubeGeo1}>
        <meshStandardMaterial color="#11141c" roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh geometry={tubeGeo2}>
        <meshStandardMaterial color="#11141c" roughness={0.45} metalness={0.2} />
      </mesh>

      {/* 4x DDR5 RGB RAM Sticks */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            ramRefs.current[i] = el;
          }}
          position={[0.022, 0.29, 0.035 + i * 0.014]}
        >
          <boxGeometry args={[0.032, 0.11, 0.006]} />
          <meshStandardMaterial
            color={pcPoweredOn ? activeSecondary : '#1f2433'}
            emissive={pcPoweredOn ? activeSecondary : '#000000'}
            emissiveIntensity={glowStrength}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Flagship RTX 4090 GPU (Horizontal Mount with Side RGB Strip) */}
      <group position={[-0.005, 0.175, -0.02]}>
        <mesh castShadow>
          <boxGeometry args={[0.135, 0.056, 0.31]} />
          <meshStandardMaterial color="#1b202e" metalness={0.85} roughness={0.22} />
        </mesh>
        {/* GPU Side RGB Diffuser Bar */}
        <mesh position={[-0.069, 0.008, 0.02]}>
          <boxGeometry args={[0.004, 0.012, 0.23]} />
          <meshStandardMaterial
            color={pcPoweredOn ? activePrimary : '#1f2433'}
            emissive={pcPoweredOn ? activePrimary : '#000000'}
            emissiveIntensity={glowStrength * 1.35}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* 3x Top Radiator RGB Fans */}
      {[-0.12, 0, 0.12].map((z, i) => (
        <CaseFan
          key={`top-${i}`}
          position={[-0.01, 0.465, z]}
          rotation={[Math.PI / 2, 0, 0]}
          color={activePrimary}
          poweredOn={pcPoweredOn}
          fanBoost={fanBoost}
          glowStrength={glowStrength}
        />
      ))}

      {/* 3x Front/Side Intake RGB Fans */}
      {[0.18, 0.3, 0.42].map((y, i) => (
        <CaseFan
          key={`front-${i}`}
          position={[0.02, y, 0.195]}
          rotation={[0, 0, 0]}
          color={activeSecondary}
          poweredOn={pcPoweredOn}
          fanBoost={fanBoost}
          glowStrength={glowStrength}
        />
      ))}

      {/* Tempered Glass Side Panel & Front Glass Panel */}
      <mesh position={[-0.122, 0.26, 0]}>
        <boxGeometry args={[0.006, 0.43, 0.435]} />
        <meshPhysicalMaterial
          color="#a8d8ff"
          transparent
          opacity={0.14}
          roughness={0.05}
          metalness={0.1}
          reflectivity={0.95}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0.26, 0.227]}>
        <boxGeometry args={[0.24, 0.43, 0.006]} />
        <meshPhysicalMaterial
          color="#a8d8ff"
          transparent
          opacity={0.13}
          roughness={0.05}
          metalness={0.1}
          reflectivity={0.95}
          depthWrite={false}
        />
      </mesh>

      {/* Internal Case Point Light */}
      {pcPoweredOn && (
        <pointLight
          position={[-0.02, 0.27, 0.02]}
          color={activePrimary}
          intensity={1.1 * rgbIntensity}
          distance={1.6}
          decay={2}
        />
      )}
    </InteractiveGroup>
  );
};

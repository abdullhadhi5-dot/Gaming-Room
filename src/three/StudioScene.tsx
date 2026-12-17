import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Html, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CAMERA_PRESETS, STUDIO_OBJECTS } from '../data/studioCatalog';
import { useStudioStore } from '../store/useStudioStore';
import { RoomArchitecture } from './RoomArchitecture';
import { DeskAndPeripherals } from './DeskAndPeripherals';
import { GamingPC } from './GamingPC';

interface StudioWorldProps {
  interactive: boolean;
  autoOrbit?: boolean;
}

const StudioWorld: React.FC<StudioWorldProps> = ({ interactive, autoOrbit = false }) => {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const isDayMode = useStudioStore((s) => s.isDayMode);
  const rgbPrimary = useStudioStore((s) => s.rgbPrimary);
  const rgbSecondary = useStudioStore((s) => s.rgbSecondary);
  const rgbRainbow = useStudioStore((s) => s.rgbRainbow);
  const rgbIntensity = useStudioStore((s) => s.rgbIntensity);

  const selectedObject = useStudioStore((s) => s.selectedObject);
  const hoveredObject = useStudioStore((s) => s.hoveredObject);
  const cameraPreset = useStudioStore((s) => s.cameraPreset);
  const customCameraTarget = useStudioStore((s) => s.customCameraTarget);
  const cameraRequestCounter = useStudioStore((s) => s.cameraRequestCounter);

  const zoomDeltaCounter = useStudioStore((s) => s.zoomDeltaCounter);
  const zoomDirection = useStudioStore((s) => s.zoomDirection);
  const movement = useStudioStore((s) => s.movement);

  // Rainbow animation state
  const [rainbowColors, setRainbowColors] = useState({
    primary: rgbPrimary,
    secondary: rgbSecondary,
  });

  // Camera fly-to interpolation state
  const flyState = useRef<{
    active: boolean;
    pos: THREE.Vector3;
    target: THREE.Vector3;
  }>({
    active: false,
    pos: new THREE.Vector3(...CAMERA_PRESETS.overview.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.overview.target),
  });

  // Trigger camera fly-to when preset or selected object changes
  useEffect(() => {
    if (cameraRequestCounter === 0) return;

    if (customCameraTarget) {
      flyState.current = {
        active: true,
        pos: new THREE.Vector3(...customCameraTarget.pos),
        target: new THREE.Vector3(...customCameraTarget.target),
      };
      return;
    }

    if (selectedObject && STUDIO_OBJECTS[selectedObject]) {
      const info = STUDIO_OBJECTS[selectedObject];
      flyState.current = {
        active: true,
        pos: new THREE.Vector3(...info.cameraPos),
        target: new THREE.Vector3(...info.cameraTarget),
      };
    } else {
      const preset = CAMERA_PRESETS[cameraPreset];
      flyState.current = {
        active: true,
        pos: new THREE.Vector3(...preset.pos),
        target: new THREE.Vector3(...preset.target),
      };
    }
  }, [cameraRequestCounter, cameraPreset, customCameraTarget, selectedObject]);

  // Handle UI zoom buttons
  useEffect(() => {
    if (zoomDeltaCounter === 0 || !controlsRef.current || !zoomDirection) return;
    const ctrl = controlsRef.current;
    const offset = camera.position.clone().sub(ctrl.target);
    const factor = zoomDirection === 'in' ? 0.8 : 1.25;
    const newLen = THREE.MathUtils.clamp(offset.length() * factor, 1.0, 8.2);
    offset.setLength(newLen);
    camera.position.copy(ctrl.target).add(offset);
    ctrl.update();
  }, [zoomDeltaCounter, zoomDirection, camera]);

  // Keyboard WASD / Arrow movement listeners
  const keysPressed = useRef<Record<string, boolean>>({});
  useEffect(() => {
    if (!interactive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      keysPressed.current[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [interactive]);

  const rainbowTick = useRef(0);
  const tempForward = useRef(new THREE.Vector3());
  const tempRight = useRef(new THREE.Vector3());
  const tempMove = useRef(new THREE.Vector3());

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // Update Rainbow Mode smoothly (throttled state update ~15fps to avoid excess re-renders)
    if (rgbRainbow) {
      rainbowTick.current += delta;
      if (rainbowTick.current > 0.065) {
        rainbowTick.current = 0;
        const c1 = new THREE.Color().setHSL((t * 0.08) % 1, 0.95, 0.55);
        const c2 = new THREE.Color().setHSL((t * 0.08 + 0.35) % 1, 0.95, 0.55);
        setRainbowColors({
          primary: '#' + c1.getHexString(),
          secondary: '#' + c2.getHexString(),
        });
      }
    }

    const ctrl = controlsRef.current;
    if (!ctrl) return;

    // Smooth camera fly-to
    if (flyState.current.active) {
      const alpha = Math.min(1, delta * 4.5);
      camera.position.lerp(flyState.current.pos, alpha);
      ctrl.target.lerp(flyState.current.target, alpha);
      ctrl.update();

      if (
        camera.position.distanceTo(flyState.current.pos) < 0.02 &&
        ctrl.target.distanceTo(flyState.current.target) < 0.02
      ) {
        flyState.current.active = false;
      }
    }

    // WASD / Touch D-pad free movement around the room
    if (interactive) {
      const fwd =
        movement.forward || keysPressed.current['KeyW'] || keysPressed.current['ArrowUp'];
      const bwd =
        movement.backward || keysPressed.current['KeyS'] || keysPressed.current['ArrowDown'];
      const lft =
        movement.left || keysPressed.current['KeyA'] || keysPressed.current['ArrowLeft'];
      const rgt =
        movement.right || keysPressed.current['KeyD'] || keysPressed.current['ArrowRight'];
      const up = movement.up || keysPressed.current['KeyE'];
      const dn = movement.down || keysPressed.current['KeyQ'];

      if (fwd || bwd || lft || rgt || up || dn) {
        flyState.current.active = false;
        const speed = 2.6 * delta;

        camera.getWorldDirection(tempForward.current);
        tempForward.current.y = 0;
        tempForward.current.normalize();

        tempRight.current.crossVectors(tempForward.current, new THREE.Vector3(0, 1, 0)).normalize();

        tempMove.current.set(0, 0, 0);
        if (fwd) tempMove.current.addScaledVector(tempForward.current, speed);
        if (bwd) tempMove.current.addScaledVector(tempForward.current, -speed);
        if (rgt) tempMove.current.addScaledVector(tempRight.current, speed);
        if (lft) tempMove.current.addScaledVector(tempRight.current, -speed);
        if (up) tempMove.current.y += speed * 0.7;
        if (dn) tempMove.current.y -= speed * 0.7;

        camera.position.add(tempMove.current);
        ctrl.target.add(tempMove.current);

        // Keep camera inside comfortable studio boundaries
        camera.position.x = THREE.MathUtils.clamp(camera.position.x, -2.95, 5.4);
        camera.position.z = THREE.MathUtils.clamp(camera.position.z, -2.2, 6.0);
        camera.position.y = THREE.MathUtils.clamp(camera.position.y, 0.55, 4.2);
        ctrl.target.x = THREE.MathUtils.clamp(ctrl.target.x, -2.7, 2.7);
        ctrl.target.z = THREE.MathUtils.clamp(ctrl.target.z, -2.2, 2.2);
        ctrl.target.y = THREE.MathUtils.clamp(ctrl.target.y, 0.3, 2.4);
        ctrl.update();
      }
    }
  });

  const activePrimary = rgbRainbow ? rainbowColors.primary : rgbPrimary;
  const activeSecondary = rgbRainbow ? rainbowColors.secondary : rgbSecondary;

  return (
    <>
      <color attach="background" args={[isDayMode ? '#141926' : '#040509']} />
      <fog attach="fog" args={[isDayMode ? '#141926' : '#040509', 8.5, 19]} />

      {/* Procedural Studio Reflections Environment (Zero External Network Dependency) */}
      <Environment resolution={256} frames={1} environmentIntensity={isDayMode ? 0.65 : 0.35}>
        <Lightformer
          form="rect"
          intensity={isDayMode ? 2.4 : 1.5}
          color={isDayMode ? '#ffffff' : activePrimary}
          scale={[6, 3, 1]}
          position={[0, 4, -2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={isDayMode ? 1.8 : 1.2}
          color={isDayMode ? '#dbeafe' : activeSecondary}
          scale={[4, 3, 1]}
          position={[-4, 2, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={isDayMode ? 2.6 : 0.9}
          color={isDayMode ? '#fff3e0' : activePrimary}
          scale={[4, 3, 1]}
          position={[4, 2.5, 0]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>

      {/* Ambient & Hemisphere Base Lighting */}
      <hemisphereLight
        args={[
          isDayMode ? '#dbeafe' : '#1e293b',
          isDayMode ? '#1e2433' : '#05060a',
          isDayMode ? 0.95 : 0.35,
        ]}
      />

      {/* Directional Sunlight (Dramatic Beams in Day Mode) */}
      <directionalLight
        position={[5.2, 4.2, 1.4]}
        intensity={isDayMode ? 2.6 : 0.35}
        color={isDayMode ? '#fff3e0' : '#4f6bff'}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={16}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />

      {/* Overhead Studio RGB Fill Lights */}
      <pointLight
        position={[0, 2.65, -0.8]}
        color={activePrimary}
        intensity={(isDayMode ? 0.6 : 2.3) * rgbIntensity}
        distance={7.5}
        decay={2}
      />
      <pointLight
        position={[-1.9, 2.1, -1.6]}
        color={activeSecondary}
        intensity={(isDayMode ? 0.45 : 1.75) * rgbIntensity}
        distance={6}
        decay={2}
      />
      <pointLight
        position={[1.7, 1.8, -1.5]}
        color={activePrimary}
        intensity={(isDayMode ? 0.4 : 1.45) * rgbIntensity}
        distance={5.5}
        decay={2}
      />
      {/* Under-Desk Floor Glow Light */}
      <pointLight
        position={[0, 0.42, -1.05]}
        color={activePrimary}
        intensity={(isDayMode ? 0.2 : 1.15) * rgbIntensity}
        distance={3.2}
        decay={2}
      />

      {/* Subtle Atmospheric Light Dust in Night Mode */}
      {!isDayMode && (
        <Sparkles
          count={36}
          scale={[5.2, 2.6, 4.2]}
          position={[0, 1.45, -0.4]}
          size={1.2}
          speed={0.22}
          opacity={0.35}
          color={activePrimary}
        />
      )}

      {/* 3D GAMING ROOM MODELS */}
      <RoomArchitecture activePrimary={activePrimary} activeSecondary={activeSecondary} />
      <DeskAndPeripherals activePrimary={activePrimary} activeSecondary={activeSecondary} />
      <GamingPC activePrimary={activePrimary} activeSecondary={activeSecondary} />

      {/* Hovered Object Floating 3D Pill */}
      {interactive && hoveredObject && STUDIO_OBJECTS[hoveredObject] && (
        <Html
          position={STUDIO_OBJECTS[hoveredObject].cameraTarget}
          center
          distanceFactor={5}
          style={{ pointerEvents: 'none' }}
        >
          <div className="whitespace-nowrap rounded-full border border-cyan-400/50 bg-[#080b14]/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-cyan-200 shadow-neonCyan backdrop-blur-md">
            {STUDIO_OBJECTS[hoveredObject].name} · Click to Inspect
          </div>
        </Html>
      )}

      {/* Orbit Controls */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.06}
        enablePan={interactive}
        enableZoom={interactive}
        enableRotate={interactive}
        autoRotate={autoOrbit}
        autoRotateSpeed={0.55}
        minDistance={0.85}
        maxDistance={8.2}
        maxPolarAngle={Math.PI * 0.495}
        minPolarAngle={0.18}
        target={[0, 1.0, -0.4]}
        onStart={() => {
          flyState.current.active = false;
        }}
      />

      {/* Post-Processing Cinematic Neon Bloom */}
      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.78}
          luminanceSmoothing={0.25}
          intensity={isDayMode ? 0.35 : 0.9}
        />
        <Vignette eskil={false} offset={0.2} darkness={isDayMode ? 0.35 : 0.62} />
      </EffectComposer>
    </>
  );
};

interface StudioCanvasProps {
  interactive?: boolean;
  autoOrbit?: boolean;
  className?: string;
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({
  interactive = true,
  autoOrbit = false,
  className = '',
}) => {
  return (
    <div className={`relative h-full w-full ${className}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: CAMERA_PRESETS.overview.pos, fov: 46, near: 0.1, far: 45 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <StudioWorld interactive={interactive} autoOrbit={autoOrbit} />
        </Suspense>
      </Canvas>
    </div>
  );
};

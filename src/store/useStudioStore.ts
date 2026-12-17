import { create } from 'zustand';
import {
  CameraPresetId,
  ChairAccent,
  DeskMaterial,
  MonitorMode,
  ObjectId,
  PageId,
  RGB_PRESETS,
} from '../data/studioCatalog';

export interface MovementInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

interface StudioState {
  currentPage: PageId;
  setPage: (page: PageId) => void;

  selectedObject: ObjectId | null;
  hoveredObject: ObjectId | null;
  setSelectedObject: (id: ObjectId | null) => void;
  setHoveredObject: (id: ObjectId | null) => void;

  isDayMode: boolean;
  toggleDayMode: () => void;
  setDayMode: (val: boolean) => void;

  rgbPrimary: string;
  rgbSecondary: string;
  rgbRainbow: boolean;
  rgbIntensity: number;
  setRgbColors: (primary: string, secondary?: string) => void;
  applyRgbPreset: (presetId: string) => void;
  setRgbRainbow: (val: boolean) => void;
  setRgbIntensity: (val: number) => void;

  // Customization options
  deskMaterial: DeskMaterial;
  setDeskMaterial: (mat: DeskMaterial) => void;

  chairAccent: ChairAccent;
  setChairAccent: (accent: ChairAccent) => void;
  chairRotationOffset: number;
  spinChair: () => void;

  monitorMode: MonitorMode;
  setMonitorMode: (mode: MonitorMode) => void;
  cycleMonitorMode: () => void;

  pcPoweredOn: boolean;
  togglePcPower: () => void;
  fanBoost: boolean;
  toggleFanBoost: () => void;

  showCollectibles: boolean;
  toggleCollectibles: () => void;
  showNeonWall: boolean;
  toggleNeonWall: () => void;
  showBoomMic: boolean;
  toggleBoomMic: () => void;

  // Camera & Movement
  cameraPreset: CameraPresetId;
  cameraRequestCounter: number;
  customCameraTarget: { pos: [number, number, number]; target: [number, number, number] } | null;
  setCameraPreset: (preset: CameraPresetId) => void;
  focusObjectIn3D: (id: ObjectId, navigateToExperience?: boolean) => void;
  flyToPosition: (pos: [number, number, number], target: [number, number, number]) => void;

  zoomDeltaCounter: number;
  zoomDirection: 'in' | 'out' | null;
  triggerZoom: (dir: 'in' | 'out') => void;

  movement: MovementInput;
  setMovementKey: (key: keyof MovementInput, active: boolean) => void;

  customizerOpen: boolean;
  setCustomizerOpen: (open: boolean) => void;
}

const MONITOR_MODES: MonitorMode[] = ['telemetry', 'matrix', 'odyssey', 'stealth'];

export const useStudioStore = create<StudioState>((set, get) => ({
  currentPage: 'home',
  setPage: (page) => set({ currentPage: page }),

  selectedObject: null,
  hoveredObject: null,
  setSelectedObject: (id) => set({ selectedObject: id }),
  setHoveredObject: (id) => set({ hoveredObject: id }),

  isDayMode: false,
  toggleDayMode: () => set((s) => ({ isDayMode: !s.isDayMode })),
  setDayMode: (val) => set({ isDayMode: val }),

  rgbPrimary: RGB_PRESETS[0].primary,
  rgbSecondary: RGB_PRESETS[0].secondary,
  rgbRainbow: false,
  rgbIntensity: 1.35,
  setRgbColors: (primary, secondary) =>
    set((s) => ({
      rgbPrimary: primary,
      rgbSecondary: secondary ?? s.rgbSecondary,
      rgbRainbow: false,
    })),
  applyRgbPreset: (presetId) => {
    const found = RGB_PRESETS.find((p) => p.id === presetId);
    if (found) {
      set({
        rgbPrimary: found.primary,
        rgbSecondary: found.secondary,
        rgbRainbow: false,
      });
    }
  },
  setRgbRainbow: (val) => set({ rgbRainbow: val }),
  setRgbIntensity: (val) => set({ rgbIntensity: val }),

  deskMaterial: 'carbon',
  setDeskMaterial: (mat) => set({ deskMaterial: mat }),

  chairAccent: 'cyan',
  setChairAccent: (accent) => set({ chairAccent: accent }),
  chairRotationOffset: 0,
  spinChair: () => set((s) => ({ chairRotationOffset: s.chairRotationOffset + Math.PI * 0.5 })),

  monitorMode: 'telemetry',
  setMonitorMode: (mode) => set({ monitorMode: mode }),
  cycleMonitorMode: () => {
    const cur = get().monitorMode;
    const idx = MONITOR_MODES.indexOf(cur);
    set({ monitorMode: MONITOR_MODES[(idx + 1) % MONITOR_MODES.length] });
  },

  pcPoweredOn: true,
  togglePcPower: () => set((s) => ({ pcPoweredOn: !s.pcPoweredOn })),
  fanBoost: false,
  toggleFanBoost: () => set((s) => ({ fanBoost: !s.fanBoost })),

  showCollectibles: true,
  toggleCollectibles: () => set((s) => ({ showCollectibles: !s.showCollectibles })),
  showNeonWall: true,
  toggleNeonWall: () => set((s) => ({ showNeonWall: !s.showNeonWall })),
  showBoomMic: true,
  toggleBoomMic: () => set((s) => ({ showBoomMic: !s.showBoomMic })),

  cameraPreset: 'overview',
  cameraRequestCounter: 0,
  customCameraTarget: null,
  setCameraPreset: (preset) =>
    set((s) => ({
      cameraPreset: preset,
      customCameraTarget: null,
      cameraRequestCounter: s.cameraRequestCounter + 1,
    })),
  focusObjectIn3D: (id, navigateToExperience = false) =>
    set((s) => ({
      selectedObject: id,
      currentPage: navigateToExperience ? 'experience' : s.currentPage,
      cameraRequestCounter: s.cameraRequestCounter + 1,
    })),
  flyToPosition: (pos, target) =>
    set((s) => ({
      customCameraTarget: { pos, target },
      cameraRequestCounter: s.cameraRequestCounter + 1,
    })),

  zoomDeltaCounter: 0,
  zoomDirection: null,
  triggerZoom: (dir) =>
    set((s) => ({
      zoomDirection: dir,
      zoomDeltaCounter: s.zoomDeltaCounter + 1,
    })),

  movement: {
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
  },
  setMovementKey: (key, active) =>
    set((s) => ({
      movement: { ...s.movement, [key]: active },
    })),

  customizerOpen: false,
  setCustomizerOpen: (open) => set({ customizerOpen: open }),
}));

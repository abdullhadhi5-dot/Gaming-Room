export type PageId =
  | 'home'
  | 'experience'
  | 'setup'
  | 'accessories'
  | 'gallery'
  | 'about'
  | 'contact';

export type ObjectId =
  | 'gaming-pc'
  | 'monitors'
  | 'keyboard'
  | 'mouse'
  | 'chair'
  | 'desk'
  | 'ceiling-lights'
  | 'neon-wall'
  | 'acoustic-panels'
  | 'shelves-posters'
  | 'accessories';

export type DeskMaterial = 'carbon' | 'obsidian' | 'walnut';
export type ChairAccent = 'cyan' | 'purple' | 'blue' | 'crimson' | 'emerald';
export type MonitorMode = 'telemetry' | 'matrix' | 'odyssey' | 'stealth';
export type CameraPresetId = 'overview' | 'station' | 'pc' | 'room-corner' | 'lounge';

export interface StudioObjectInfo {
  id: ObjectId;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: string;
  specs: { label: string; value: string }[];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface RgbPreset {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

export const RGB_PRESETS: RgbPreset[] = [
  {
    id: 'cyber-cyan',
    name: 'Cyber Cyan',
    primary: '#00f0ff',
    secondary: '#9d4edd',
    accent: '#3b82f6',
  },
  {
    id: 'hyper-purple',
    name: 'Hyper Purple',
    primary: '#a855f7',
    secondary: '#00f0ff',
    accent: '#ec4899',
  },
  {
    id: 'cobalt-pulse',
    name: 'Cobalt Pulse',
    primary: '#3b82f6',
    secondary: '#06b6d4',
    accent: '#8b5cf6',
  },
  {
    id: 'synthwave',
    name: 'Synthwave Neon',
    primary: '#f72585',
    secondary: '#4cc9f0',
    accent: '#7209b7',
  },
  {
    id: 'emerald-core',
    name: 'Emerald Matrix',
    primary: '#10b981',
    secondary: '#00f0ff',
    accent: '#34d399',
  },
  {
    id: 'crimson-overdrive',
    name: 'Crimson Overdrive',
    primary: '#ef4444',
    secondary: '#f97316',
    accent: '#a855f7',
  },
];

export const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; pos: [number, number, number]; target: [number, number, number]; description: string }
> = {
  overview: {
    label: 'Studio Overview',
    pos: [4.6, 2.75, 4.9],
    target: [0, 1.0, -0.4],
    description: 'Wide architectural view of the complete NEXUS sanctuary.',
  },
  station: {
    label: 'Battle Station',
    pos: [0.15, 1.62, 1.85],
    target: [0, 1.12, -1.25],
    description: 'First-person command view facing the triple curved OLED array.',
  },
  pc: {
    label: 'Titan PC Showcase',
    pos: [2.15, 1.55, 0.35],
    target: [1.28, 1.18, -1.18],
    description: 'Macro close-up into the tempered glass custom water-cooled rig.',
  },
  'room-corner': {
    label: 'Neon & Shelves',
    pos: [-2.6, 2.0, 2.4],
    target: [-1.5, 1.45, -1.4],
    description: 'Side-angle showcasing acoustic walls, floating shelves, and neon art.',
  },
  lounge: {
    label: 'Ergonomic Profile',
    pos: [-2.35, 1.55, 2.1],
    target: [0.1, 0.9, 0.15],
    description: 'Low profile highlighting the carbon chair and under-desk RGB glow.',
  },
};

export const STUDIO_OBJECTS: Record<ObjectId, StudioObjectInfo> = {
  'gaming-pc': {
    id: 'gaming-pc',
    name: 'NEXUS TITAN X9 Custom Rig',
    category: 'Core Hardware',
    tagline: 'Dual-Chamber Panoramic Glass Workstation',
    description:
      'Hand-built flagship gaming tower housed in chamfered low-iron tempered glass. Features a custom 360mm liquid-cooled loop, vertical GPU showcase, and addressable 60 FPS RGB telemetry.',
    price: '$5,490',
    specs: [
      { label: 'GPU', value: 'RTX 4090 24GB OC Founders Custom' },
      { label: 'CPU', value: 'Ryzen 9 9950X (5.7 GHz Boost)' },
      { label: 'Memory', value: '64GB DDR5-6400 CL30 RGB' },
      { label: 'Cooling', value: '360mm AIO Liquid + 6x MagLev Fans' },
    ],
    cameraPos: [2.15, 1.52, 0.32],
    cameraTarget: [1.28, 1.18, -1.18],
  },
  monitors: {
    id: 'monitors',
    name: 'Triple 34" Curved QD-OLED Array',
    category: 'Visual Immersion',
    tagline: '1000R Wrap-Around 240Hz Panoramic Canvas',
    description:
      'Three synchronized curved OLED panels mounted on zero-gravity pneumatic arms, creating an uninterrupted 160-degree field of view with 0.03ms response time and true obsidian blacks.',
    price: '$3,290',
    specs: [
      { label: 'Resolution', value: '3x 3440×1440 WQHD Curved' },
      { label: 'Refresh Rate', value: '240Hz Adaptive-Sync HDR1000' },
      { label: 'Curvature', value: '1000R Peripheral Wrap' },
      { label: 'Calibration', value: '99.3% DCI-P3 Factory Calibrated' },
    ],
    cameraPos: [0.0, 1.58, 1.35],
    cameraTarget: [0, 1.3, -1.35],
  },
  keyboard: {
    id: 'keyboard',
    name: 'NEXUS MK-100 Mechanical Keyboard',
    category: 'Peripherals',
    tagline: 'CNC Anodized Aluminum Gasket-Mount 75%',
    description:
      'Machined from a solid billet of aircraft-grade dark aluminum with multi-layer Poron acoustic dampening, hot-swappable lubed linear switches, and diffused per-key RGB.',
    price: '$340',
    specs: [
      { label: 'Chassis', value: 'CNC 6063 Anodized Aluminum' },
      { label: 'Switches', value: 'Hall-Effect Magnetic Rapid Trigger' },
      { label: 'Polling', value: '8,000Hz Ultra-Low Latency' },
      { label: 'Keycaps', value: 'Double-Shot PBT Translucent Shine' },
    ],
    cameraPos: [0.15, 1.35, -0.25],
    cameraTarget: [-0.15, 0.85, -0.95],
  },
  mouse: {
    id: 'mouse',
    name: 'APEX Aero Wireless Mouse',
    category: 'Peripherals',
    tagline: '49g Magnesium Exoskeleton Esports Mouse',
    description:
      'Featherweight symmetrical silhouette sculpted for zero-drag precision. Paired with a magnetic 8KHz RGB receiver dock and glass-infused PTFE skates.',
    price: '$199',
    specs: [
      { label: 'Weight', value: '49 Grams Magnesium Shell' },
      { label: 'Sensor', value: '35,000 DPI Optical Flagship' },
      { label: 'Wireless', value: '8KHz HyperSpeed + 95h Battery' },
      { label: 'Switches', value: 'Optical Micro-Switches (100M)' },
    ],
    cameraPos: [0.55, 1.25, -0.35],
    cameraTarget: [0.35, 0.84, -0.95],
  },
  chair: {
    id: 'chair',
    name: 'VANGUARD Carbon Ergonomic Throne',
    category: 'Furniture',
    tagline: 'Forged Carbon Spine with Alcantara Bolsters',
    description:
      'Engineered for 12-hour marathon sessions. Combines a sculpted carbon-weave exoskeleton, auto-adapting lumbar suspension, magnetic memory-foam headrest, and illuminated side trim.',
    price: '$1,290',
    specs: [
      { label: 'Frame', value: 'Forged Carbon + Cast Aluminum Base' },
      { label: 'Upholstery', value: 'Perforated Alcantara & Matte Leather' },
      { label: 'Armrests', value: '4D Magnetic CNC Metal Pads' },
      { label: 'Recline', value: '90°–155° Synchronized Tilt Lock' },
    ],
    cameraPos: [-1.75, 1.45, 1.65],
    cameraTarget: [0.0, 0.85, 0.05],
  },
  desk: {
    id: 'desk',
    name: 'MONOLITH Pro Motorized Desk',
    category: 'Furniture',
    tagline: '200cm Stealth Carbon Battle Surface',
    description:
      'Architectural dual-motor sit-stand chassis supporting up to 180kg effortlessly. Features a concealed rear cable channel, full-length micro-textured RGB desk mat, and under-edge light diffuser.',
    price: '$1,450',
    specs: [
      { label: 'Dimensions', value: '200cm × 85cm × 3.2cm Beveled' },
      { label: 'Actuators', value: 'Dual Whisper-Quiet Brushless' },
      { label: 'Cable Tray', value: 'Integrated Magnetic Raceway' },
      { label: 'Surface', value: 'Carbon Weave / Obsidian / Walnut' },
    ],
    cameraPos: [2.25, 1.45, 1.75],
    cameraTarget: [0, 0.78, -1.1],
  },
  'ceiling-lights': {
    id: 'ceiling-lights',
    name: 'HEX-MATRIX RGB Ceiling Channels',
    category: 'Lighting Architecture',
    tagline: 'Recessed Architectural Diffusion Grid',
    description:
      'Custom recessed aluminum extrusion channels embedded directly into the acoustic matte ceiling, casting uniform zero-glare neon gradients across the entire studio.',
    price: '$890',
    specs: [
      { label: 'Output', value: '4,800 Lumens Addressable RGBIC' },
      { label: 'CRI', value: '96+ Studio Color Accuracy' },
      { label: 'Sync', value: 'Real-Time Screen & Audio Reactive' },
      { label: 'Diffuser', value: 'Optical Smoked Polycarbonate' },
    ],
    cameraPos: [2.6, 1.4, 2.6],
    cameraTarget: [0, 2.75, -0.5],
  },
  'neon-wall': {
    id: 'neon-wall',
    name: 'NEXUS Cyber Neon Wall Array',
    category: 'Lighting Architecture',
    tagline: 'Hand-Crafted Silicone LED & Hex Tiles',
    description:
      'Bespoke NEXUS studio emblem paired with modular hexagonal wall luminaires that pulse smoothly in sync with your selected RGB palette.',
    price: '$640',
    specs: [
      { label: 'Material', value: '6mm Clear Acrylic + Diffused LED' },
      { label: 'Modules', value: '12x Touch-Capacitive Hex Tiles' },
      { label: 'Control', value: 'Unified Studio RGB Hub' },
      { label: 'Lifespan', value: '50,000+ Hours Low-Heat' },
    ],
    cameraPos: [-0.2, 1.85, 1.4],
    cameraTarget: [0, 2.05, -2.2],
  },
  'acoustic-panels': {
    id: 'acoustic-panels',
    name: 'Acoustic Pyramid & Slat Wall System',
    category: 'Acoustic Engineering',
    tagline: 'Studio-Grade NRC 0.95 Sound Absorption',
    description:
      'Precision-milled charcoal pyramid acoustic tiles and vertical matte timber slats eliminate room flutter echo for crystal-clear voice capture and immersive spatial audio.',
    price: '$1,120',
    specs: [
      { label: 'Rating', value: 'NRC 0.95 High-Density Foam' },
      { label: 'Backing', value: 'Fire-Rated Matte Obsidian Felt' },
      { label: 'Coverage', value: '360° Perimeter Acoustic Treatment' },
      { label: 'Finish', value: 'Velvet Matte Charcoal' },
    ],
    cameraPos: [-0.8, 1.75, 1.6],
    cameraTarget: [-2.8, 1.5, -0.8],
  },
  'shelves-posters': {
    id: 'shelves-posters',
    name: 'Floating Glass Shelves & Collectibles',
    category: 'Decor & Collectibles',
    tagline: 'LED-Lit Display Ledges & Cyber Art Frames',
    description:
      'Architectural floating shelves with concealed downward LED strips displaying limited-edition cyber helmets, glowing energy cores, and museum-glass framed gaming posters.',
    price: '$780',
    specs: [
      { label: 'Shelves', value: 'Smoked Glass + Aluminum Brackets' },
      { label: 'Frames', value: 'Anti-Reflective Matte Black Metal' },
      { label: 'Lighting', value: 'Warm-to-Neon Tunable LED Strips' },
      { label: 'Artifacts', value: 'Numbered Studio Collectibles' },
    ],
    cameraPos: [-1.1, 1.8, 0.9],
    cameraTarget: [-2.85, 1.75, -0.9],
  },
  accessories: {
    id: 'accessories',
    name: 'Creator Audio & Desk Accessories',
    category: 'Audio & Studio Gear',
    tagline: 'Planar Headset, XLR Boom Mic & Studio Monitors',
    description:
      'Complete creator suite featuring a cardioid XLR condenser mic on a low-profile spring arm, dual near-field studio speakers, planar magnetic headphones on an RGB stand, and a pro wireless controller.',
    price: '$1,380',
    specs: [
      { label: 'Microphone', value: 'Broadcast Cardioid XLR + Boom Arm' },
      { label: 'Headset', value: '100mm Planar Magnetic Spatial' },
      { label: 'Speakers', value: 'Dual Bi-Amped Carbon Monitors' },
      { label: 'Controller', value: 'Hall-Effect Pro Wireless Pad' },
    ],
    cameraPos: [-1.35, 1.55, 0.2],
    cameraTarget: [-1.05, 1.15, -1.15],
  },
};

export const GALLERY_SHOTS = [
  {
    id: 'cyber-command',
    title: 'Cyber Command Center',
    subtitle: 'Cyber Cyan + Hyper Purple Night Mode',
    presetId: 'cyber-cyan',
    cameraPreset: 'station' as CameraPresetId,
    isDayMode: false,
    tag: 'Signature Setup',
  },
  {
    id: 'titan-macro',
    title: 'Titan X9 Glass Reactor',
    subtitle: 'Liquid-Cooled Showcase Close-Up',
    presetId: 'hyper-purple',
    cameraPreset: 'pc' as CameraPresetId,
    isDayMode: false,
    tag: 'Hardware',
  },
  {
    id: 'architectural-day',
    title: 'Architectural Daylight',
    subtitle: 'Natural Skylight & Acoustic Timber',
    presetId: 'cobalt-pulse',
    cameraPreset: 'overview' as CameraPresetId,
    isDayMode: true,
    tag: 'Day Mode',
  },
  {
    id: 'synthwave-sanctuary',
    title: 'Synthwave Lounge',
    subtitle: 'Magenta & Cyan Neon Immersion',
    presetId: 'synthwave',
    cameraPreset: 'room-corner' as CameraPresetId,
    isDayMode: false,
    tag: 'Lighting Preset',
  },
  {
    id: 'emerald-stealth',
    title: 'Emerald Matrix Studio',
    subtitle: 'Low-Profile Ergonomic Perspective',
    presetId: 'emerald-core',
    cameraPreset: 'lounge' as CameraPresetId,
    isDayMode: false,
    tag: 'Ergonomics',
  },
  {
    id: 'crimson-overdrive',
    title: 'Crimson Overdrive',
    subtitle: 'High-Contrast Esports Arena Mood',
    presetId: 'crimson-overdrive',
    cameraPreset: 'overview' as CameraPresetId,
    isDayMode: false,
    tag: 'Esports',
  },
];

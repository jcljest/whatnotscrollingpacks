export interface PackImage {
  id: string;
  url: string;
  file?: File;
  name: string;
}

export interface AppSettings {
  scrollSpeed: number; // Seconds for one full loop (lower is faster? No, let's use velocity concept or total time)
  // Let's use duration for the animation. Lower duration = faster.
  animationDuration: number;
  itemHeight: number; // in pixels
  gap: number; // in pixels
  backgroundColor: string; // Hex code
  showControls: boolean;
  chromaKeyMode: boolean; // Presets BG to green/magenta
}

export const DEFAULT_PACK_IMAGES: PackImage[] = [
  { id: '1', url: 'https://picsum.photos/300/400?random=1', name: 'Collector Booster 1' },
  { id: '2', url: 'https://picsum.photos/300/400?random=2', name: 'Collector Booster 2' },
  { id: '3', url: 'https://picsum.photos/300/400?random=3', name: 'Set Booster 1' },
  { id: '4', url: 'https://picsum.photos/300/400?random=4', name: 'Draft Booster 1' },
];
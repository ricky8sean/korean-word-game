
export interface FallingWord {
  id: string;
  text: string;
  x: number;
  duration: number;
  startTime: number;
  isPopping: boolean;
}

export interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  type: 'circle' | 'rect';
}

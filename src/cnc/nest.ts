// src/cnc/nest.ts
export interface Rect { id: string; w: number; h: number; rot90?: boolean; }
export interface Placed extends Rect { x: number; y: number; rotated: boolean; }
export interface Sheet { w: number; h: number; items: Placed[]; }

export function nest(rects: Rect[], sheetW: number, sheetH: number, kerf: number): Sheet[] {
  // Simple skyline algorithm with 0/90 rotation try
  // 1) sort by max(w,h) desc
  // 2) place greedily into current sheet; if none fits, open new sheet
  // (Implement deterministically; keep gaps ≥ kerf)
  return [];
}
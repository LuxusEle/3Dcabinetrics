// src/builders/baseCabinet.ts
import * as THREE from 'three';
import { beginUnit, endUnit, createPanel } from '../engine/panel';

export interface BaseCabinetParams {
  panel_thk: number; plinth: number; face_mat_thk: number; edge_band_thk: number;
  door_gap: number; groove_depth: number; back_thk: number;
  typ: 'door' | 'sink' | 'drawer';
  user_drawer_count?: number;
  user_drawer_config?: 'equal' | '1_large_2_small';
  shelf_count_for_doors?: number;
  gola?: boolean;
}

export function buildBaseCabinet(
  scene: THREE.Scene,
  name: string,
  origin: [number, number, number],
  size: { w: number; d: number; h: number; },
  p: BaseCabinetParams,
  materials: Record<string, THREE.Material>
): THREE.Group {
  const g = beginUnit(name);
  const { w, d, h } = size;
  const {
    panel_thk, plinth, groove_depth, back_thk, door_gap,
    face_mat_thk, edge_band_thk, typ, gola = true
  } = p;

  // Bottom (XY, thickness downward → we’ll just place at z=0)
  g.add(createPanel({
    plane: 'xy', origin: [0,0,0], width: w, height: d, thickness: panel_thk, name: 'Bottom', material: materials.carcass
  }));

  // Left side (push up to height-plinth-panel_thk)
  const sideH = h - plinth - panel_thk;
  g.add(createPanel({
    plane: 'yz', origin: [0,0,panel_thk], width: d, height: sideH, thickness: panel_thk, name: 'Left', material: materials.carcass
  }));
  // Right side
  g.add(createPanel({
    plane: 'yz', origin: [w - panel_thk, 0, panel_thk], width: d, height: sideH, thickness: panel_thk, name: 'Right', material: materials.carcass
  }));

  // Stretchers (front/back)
  const sDepth = 100; // mm
  const sZ = h - plinth;
  const railY = gola ? 26 : 0;

  // Front stretcher
  g.add(createPanel({
    plane: 'xy',
    origin: [panel_thk, railY, sZ - panel_thk], // sit on top of carcass
    width: w - 2*panel_thk,
    height: sDepth,
    thickness: panel_thk,
    name: 'Front Stretcher',
    material: materials.carcass
  }));
  // Back stretcher
  g.add(createPanel({
    plane: 'xy',
    origin: [panel_thk, d - sDepth, sZ - panel_thk],
    width: w - 2*panel_thk,
    height: sDepth,
    thickness: panel_thk,
    name: 'Back Stretcher',
    material: materials.carcass
  }));

  // Grooved back panel (inserted)
  const bw = w - 2*panel_thk + 2*groove_depth;
  const bh = sideH - 2*panel_thk + 2*groove_depth;
  const bx = panel_thk - groove_depth;
  const by = d - back_thk - panel_thk;
  g.add(createPanel({
    plane: 'xz',
    origin: [bx, by, panel_thk - groove_depth],
    width: bw, height: bh, thickness: back_thk,
    name: 'Back Panel', material: materials.back
  }));

  // Doors / Drawers (front faces only; runners/boxes optional later)
  if (typ === 'door' || typ === 'sink') {
    // Single or double door by width
    const doorSideClear = 3;
    const doorH = (gola ? (h - plinth - 30) : (h - plinth));
    const avail = w - 2*doorSideClear;
    if (w < 599.5) {
      g.add(createPanel({
        plane: 'xz',
        origin: [doorSideClear, 0, 0 + edge_band_thk],
        width: avail, height: doorH, thickness: face_mat_thk,
        name: 'Door', material: materials.door
      }));
    } else {
      const total = avail - door_gap;
      const half = total / 2;
      // Left
      g.add(createPanel({
        plane: 'xz',
        origin: [doorSideClear, 0, edge_band_thk],
        width: half, height: doorH, thickness: face_mat_thk,
        name: 'Left Door', material: materials.door
      }));
      // Right
      g.add(createPanel({
        plane: 'xz',
        origin: [doorSideClear + half + door_gap, 0, edge_band_thk],
        width: half, height: doorH, thickness: face_mat_thk,
        name: 'Right Door', material: materials.door
      }));
    }
  }
  // (Drawers faces logic mirrors your Ruby — omitted for brevity; same pattern.)

  // Place group at world origin
  g.position.set(origin[0], origin[1], origin[2]);

  scene.add(g);
  return endUnit(g);
}
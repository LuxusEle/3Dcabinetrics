// src/cnc/extract2d.ts
import * as THREE from 'three';
export interface Panel2D { id:string; w:number; h:number; thk:number; mat:string; allowRotate:boolean; }
export function extractPanels(root: THREE.Group): Panel2D[] {
  // Traverse, detect panels by mesh.name or userData
  // Derive w/h/thk from mesh.geometry.parameters (BoxGeometry)
  return [];
}
// src/engine/panel.ts
import * as THREE from 'three';

export type Plane = 'xy' | 'xz' | 'yz';

export interface PanelSpec {
  plane: Plane;
  origin: [number, number, number]; // mm
  width: number;    // mm
  height: number;   // mm
  thickness: number;// mm (push-pull)
  name?: string;
  material?: THREE.Material;
}

export function createPanel(spec: PanelSpec): THREE.Mesh {
  const { plane, origin, width, height, thickness, name, material } = spec;

  // Base box (axis-aligned at origin)
  let geom: THREE.BoxGeometry;
  let mesh: THREE.Mesh;

  // For each plane, map W/H to box faces; thickness extrudes orthogonal
  if (plane === 'xy') {
    geom = new THREE.BoxGeometry(width, height, thickness);
  } else if (plane === 'xz') {
    geom = new THREE.BoxGeometry(width, thickness, height);
  } else { // 'yz'
    geom = new THREE.BoxGeometry(thickness, width, height);
  }

  mesh = new THREE.Mesh(geom, material ?? new THREE.MeshStandardMaterial({ metalness: 0.1, roughness: 0.6 }));
  mesh.name = name ?? 'Panel';

  // Position the "lower-left-back" corner like SketchUp faces
  // BoxGeometry is centered; shift by half extents to align at origin corner
  const half = new THREE.Vector3().setFromMatrixPosition(mesh.matrixWorld);
  const box = new THREE.Box3().setFromObject(mesh);
  const size = new THREE.Vector3();
  box.getSize(size);

  // Move so that min corner = (0,0,0)
  mesh.position.set(size.x / 2, size.y / 2, size.z / 2);

  // Now translate to world origin (mm)
  mesh.position.x += origin[0];
  mesh.position.y += origin[1];
  mesh.position.z += origin[2];

  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

// Group helpers
export function beginUnit(name: string): THREE.Group {
  const g = new THREE.Group();
  g.name = name;
  return g;
}
export function endUnit(group: THREE.Group): THREE.Group {
  return group;
}
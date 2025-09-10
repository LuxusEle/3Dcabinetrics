import * as THREE from 'three';

export const materialLibrary: Record<string, THREE.Material> = {
  "Board_18mm_White": new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.1, roughness: 0.6 }),
  "HDF_6mm": new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.1, roughness: 0.6 }),
  "MDF_18mm_PET": new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.1, roughness: 0.6 }),
};

// You can add more materials and their properties here.
// For example, to include grain direction or other metadata:
export interface MaterialMetadata {
  material: THREE.Material;
  grainDirection?: 'width' | 'height'; // 'width' or 'height' for grain along that axis
  color?: string;
  // Add other properties as needed
}

export const detailedMaterialLibrary: Record<string, MaterialMetadata> = {
  "Board_18mm_White": {
    material: new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.1, roughness: 0.6 }),
    grainDirection: 'width', // Example: grain runs along the width by default
    color: '#FFFFFF'
  },
  "HDF_6mm": {
    material: new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.1, roughness: 0.6 }),
    grainDirection: 'width',
    color: '#888888'
  },
  "MDF_18mm_PET": {
    material: new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.1, roughness: 0.6 }),
    grainDirection: 'width',
    color: '#CCCCCC'
  },
};
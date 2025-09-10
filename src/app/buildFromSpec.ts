// src/app/buildFromSpec.ts
import * as THREE from 'three';
import { buildBaseCabinet } from '../builders/baseCabinet';
import { z } from 'zod';
import { CabinetSpecSchema } from '../ai/schema';

export async function buildProject(scene: THREE.Scene, json: unknown, mats: Record<string, THREE.Material>) {
  const spec = CabinetSpecSchema.parse(json);

  for (const box of spec.boxes) {
    const name = box.name ?? `${box.type} box`;
    const origin:[number,number,number] = box.origin as any;
    const size = { w: box.size.w, d: box.size.d, h: box.size.h };
    const p = { ...spec.global, ...box.params };

    switch (box.type) {
      case 'base':
        buildBaseCabinet(scene, name, origin, size, p, {
          carcass: mats['carcass'],
          back: mats['back'],
          door: mats['door'],
          shelf: mats['shelf']
        });
        break;
      // TODO: wall, tall, corner, top_corner, open (same pattern)
    }
  }
}
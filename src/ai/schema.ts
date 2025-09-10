import { z } from 'zod';

export const CabinetSpecSchema = z.object({
  project: z.object({
    name: z.string(),
    units: z.enum(["mm"])
  }),
  global: z.object({
    panel_thk: z.number(),
    back_thk: z.number(),
    groove_depth: z.number(),
    door_gap: z.number(),
    edge_band_thk: z.number(),
    face_mat_thk: z.number(),
    plinth: z.number(),
    materials: z.object({
      carcass: z.string(),
      back: z.string(),
      door: z.string(),
      shelf: z.string()
    })
  }),
  boxes: z.array(z.object({
    type: z.enum(["base", "wall", "tall", "corner", "top_corner", "open"]),
    name: z.string().optional(),
    origin: z.array(z.number()).length(3),
    size: z.object({
      w: z.number(),
      d: z.number(),
      h: z.number()
    }),
    params: z.object({
      typ: z.enum(["door", "sink", "drawer"]),
      gola: z.boolean().optional(),
      user_drawer_count: z.number().optional(),
      user_drawer_config: z.enum(["equal", "1_large_2_small"]).optional(),
      shelf_count_for_doors: z.number().optional()
    }).passthrough() // Allow additional parameters not explicitly defined
  }))
});

export type CabinetSpec = z.infer<typeof CabinetSpecSchema>;
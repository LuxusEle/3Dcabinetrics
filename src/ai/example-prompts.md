# Example AI Prompts for CabinetSpec JSON Generation

This document provides examples of user prompts and the expected `CabinetSpec JSON v1` output. The AI agent should be trained to convert natural language descriptions of kitchen layouts into this strict JSON schema.

---

## System Prompt Excerpt (for AI Agent)

* You convert a kitchen text spec into `CabinetSpec JSON v1`.
* Use mm for all units. Every box must include `type`, `origin`, `size`, and `params`.
* For base cabinets with “gola/handleless”, subtract 30mm from door faces vertically.
* Sink units remove back stretcher and create front/back sink rails (100mm).
* Corner rules: blind panel widths = 370–600mm typical, etc.
* Ensure all material names used in `boxes` match those defined in `global.materials`.

---

## User Prompt Example 1: Simple L-shape Kitchen

**User Prompt:**
> L-shape: start at 0,0. 600 base with 3 drawers, next 900 sink, then 600 door. Depth 560, height 760, plinth 100, 18mm carcass, 6mm back, gola true.

**Expected AI Output (CabinetSpec JSON):**
```json
{
  "project": { "name": "L-Shape Kitchen", "units": "mm" },
  "global": {
    "panel_thk": 18,
    "back_thk": 6,
    "groove_depth": 8,
    "door_gap": 3,
    "edge_band_thk": 1,
    "face_mat_thk": 18,
    "plinth": 100,
    "materials": {
      "carcass": "Board_18mm_White",
      "back": "HDF_6mm",
      "door": "MDF_18mm_PET",
      "shelf": "Board_18mm_White"
    }
  },
  "boxes": [
    {
      "type": "base",
      "name": "Base Cabinet 600 - Drawers",
      "origin": [0,0,0],
      "size": { "w": 600, "d": 560, "h": 760 },
      "params": {
        "typ": "drawer",
        "gola": true,
        "user_drawer_count": 3,
        "user_drawer_config": "equal",
        "shelf_count_for_doors": 0
      }
    },
    {
      "type": "base",
      "name": "Base Cabinet 900 - Sink",
      "origin": [600,0,0],
      "size": { "w": 900, "d": 560, "h": 760 },
      "params": {
        "typ": "sink",
        "gola": true,
        "shelf_count_for_doors": 0
      }
    },
    {
      "type": "base",
      "name": "Base Cabinet 600 - Door",
      "origin": [1500,0,0],
      "size": { "w": 600, "d": 560, "h": 760 },
      "params": {
        "typ": "door",
        "gola": true,
        "shelf_count_for_doors": 1
      }
    }
  ]
}
```

---

## User Prompt Example 2: Wall Cabinet with Specific Dimensions

**User Prompt:**
> Add a wall cabinet above the 600 door unit. It should be 600 wide, 350 deep, and 720 high. Make it a single door.

**Expected AI Output (CabinetSpec JSON - assuming this is an addition to the previous spec):**
```json
{
  "project": { "name": "L-Shape Kitchen", "units": "mm" },
  "global": {
    "panel_thk": 18,
    "back_thk": 6,
    "groove_depth": 8,
    "door_gap": 3,
    "edge_band_thk": 1,
    "face_mat_thk": 18,
    "plinth": 100,
    "materials": {
      "carcass": "Board_18mm_White",
      "back": "HDF_6mm",
      "door": "MDF_18mm_PET",
      "shelf": "Board_18mm_White"
    }
  },
  "boxes": [
    // ... (previous base cabinets)
    {
      "type": "wall",
      "name": "Wall Cabinet 600 - Door",
      "origin": [1500,0,760], // Assuming base cabinet height is 760, so wall starts at Z=760
      "size": { "w": 600, "d": 350, "h": 720 },
      "params": {
        "typ": "door",
        "gola": false, // Wall cabinets typically don't have gola unless specified
        "shelf_count_for_doors": 2
      }
    }
  ]
}
```

---

## User Prompt Example 3: Tall Cabinet

**User Prompt:**
> I need a tall cabinet, 2100mm high, 600mm wide, and 580mm deep, for an oven. Place it at 0,0.

**Expected AI Output (CabinetSpec JSON):**
```json
{
  "project": { "name": "Kitchen with Tall Unit", "units": "mm" },
  "global": {
    "panel_thk": 18,
    "back_thk": 6,
    "groove_depth": 8,
    "door_gap": 3,
    "edge_band_thk": 1,
    "face_mat_thk": 18,
    "plinth": 100,
    "materials": {
      "carcass": "Board_18mm_White",
      "back": "HDF_6mm",
      "door": "MDF_18mm_PET",
      "shelf": "Board_18mm_White"
    }
  },
  "boxes": [
    {
      "type": "tall",
      "name": "Tall Oven Cabinet",
      "origin": [0,0,0],
      "size": { "w": 600, "d": 580, "h": 2100 },
      "params": {
        "typ": "oven", // Custom type for tall cabinets
        "gola": true,
        "shelf_count_for_doors": 0
      }
    }
  ]
}
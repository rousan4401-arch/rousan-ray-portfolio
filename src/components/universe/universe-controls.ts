/**
 * Pointer state shared between the hero's DOM listeners and the 3D scene.
 * It is a plain mutable object so pointer moves never re-render React.
 */
export type UniverseControls = {
  /** Mouse position across the window, -1 (left/bottom) to 1 (right/top). */
  pointerX: number;
  pointerY: number;
  /** Drag distance not yet applied to the planet, in radians. */
  dragX: number;
  dragY: number;
  dragging: boolean;
};

export function createUniverseControls(): UniverseControls {
  return { pointerX: 0, pointerY: 0, dragX: 0, dragY: 0, dragging: false };
}

/** Radians of planet rotation per pixel dragged. */
export const DRAG_SPIN_PER_PX = 0.008;
export const DRAG_TILT_PER_PX = 0.004;

export type UniverseQuality = "low" | "high";

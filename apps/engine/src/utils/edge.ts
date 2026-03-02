/**
 * Shared utility functions for edge calculations in Pythia metrics.
 */

/**
 * Clamp a value to the edge range [-1, 1].
 * All upset risk factors must be clamped to this range before weighting.
 *
 * @param x - The value to clamp
 * @returns The clamped value in [-1, 1]
 */
export function clampEdge(x: number): number {
  return Math.max(-1, Math.min(1, x));
}

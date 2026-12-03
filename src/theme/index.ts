/**
 * Theme configuration — Stage 1, Phase 1.5 (specs/roadmap.md Phase 1.5).
 *
 * The single import point for the design system. All screens and
 * components consume tokens from `@/theme`; nothing outside this
 * directory defines design values.
 *
 * Plain-object exports per Stage 1 decision D6 — no React context.
 * A dark palette can later slot in behind the same interface
 * (decision D2).
 */

import { colors } from "./colors";
import { typography, type TypeScaleEntry } from "./typography";
import { space, radii, controlHeight, iconSize, padding } from "./spacing";
import {
  card as shadowCard,
  floating as shadowFloating,
  overlay as shadowOverlay,
} from "./shadows";

export {
  colors,
  typography,
  space,
  radii,
  controlHeight,
  iconSize,
  padding,
  shadowCard,
  shadowFloating,
  shadowOverlay,
};
export type { TypeScaleEntry };

/**
 * Assembled theme — one object for consumers that prefer a single
 * import (`theme.colors.primary.default`). Individual group exports
 * remain available for direct access.
 */
export const theme = {
  colors,
  typography,
  space,
  radii,
  controlHeight,
  iconSize,
  padding,
  shadows: {
    card: shadowCard,
    floating: shadowFloating,
    overlay: shadowOverlay,
  },
} as const;

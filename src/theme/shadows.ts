/**
 * Shadow and elevation tokens — Stage 1, Phase 1.4 (specs/roadmap.md Phase 1.4).
 *
 * Extracted from `design/job app tracker reference.png`: cards float on
 * the lavender canvas with very subtle elevation; floating elements
 * (FAB, bottom sheets) lift slightly higher.
 *
 * Each entry is a `ViewStyle`-compatible object containing both the iOS
 * shadow properties and the Android `elevation` counterpart, so
 * consumers can spread it into `StyleSheet.create` directly.
 *
 * Import type from react-native (not expo-router) to stay runtime-safe.
 */
import type { ViewStyle } from "react-native";

/**
 * Card elevation — barely-there lift for white cards on the lavender
 * background (metric cards, application cards, inputs).
 *
 * Deliberately softer than typical Material elevations: the reference
 * separates cards with background contrast first, shadow second.
 */
export const card: ViewStyle = {
  shadowColor: "#1A1A2E",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 2,
};

/**
 * Floating elevation — header widgets, the FAB, dropdown menus.
 */
export const floating: ViewStyle = {
  shadowColor: "#1A1A2E",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 12,
  elevation: 6,
};

/**
 * Overlay elevation — modals and bottom sheets that cover the screen.
 */
export const overlay: ViewStyle = {
  shadowColor: "#1A1A2E",
  shadowOffset: { width: 0, height: -4 },
  shadowOpacity: 0.16,
  shadowRadius: 20,
  elevation: 12,
};

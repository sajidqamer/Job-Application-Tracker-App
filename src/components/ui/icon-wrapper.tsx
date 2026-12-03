/**
 * Icon — Stage 2, Phase 2.5 `icon wrapper` (built early per decision D3:
 * the Phase 2.1 icon button depends on it).
 *
 * Standardizes Lucide icon size, color, and stroke width via tokens.
 * Pass any Lucide icon component; render inside a View so press
 * targets can wrap it.
 */
import { StyleSheet, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { colors, iconSize } from "@/theme";

export type IconSize = "sm" | "md" | "lg" | "xl";

const sizeMap = {
  sm: iconSize.sm,
  md: iconSize.md,
  lg: iconSize.lg,
  xl: iconSize.xl,
} as const;

type IconProps = {
  /** Any Lucide icon component. */
  icon: LucideIcon;
  size?: IconSize;
  color?: string;
  /** Stroke width; the reference uses a consistent medium stroke. */
  strokeWidth?: number;
};

export function Icon({
  icon: Source,
  size = "md",
  color = colors.text.primary,
  strokeWidth = 2,
}: IconProps) {
  return (
    <View style={styles.container} pointerEvents="none">
      <Source size={sizeMap[size]} color={color} strokeWidth={strokeWidth} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});

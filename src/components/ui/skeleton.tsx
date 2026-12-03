/**
 * Skeleton — Stage 2, Phase 2.6 (specs/roadmap.md Phase 2.6).
 *
 * Placeholder block for loading layouts: muted rounded rectangle sized
 * via props. Compose rows of them to sketch any screen while loading.
 */
import { StyleSheet, View, type ViewStyle } from "react-native";
import { colors, radii, controlHeight } from "@/theme";

type SkeletonProps = {
  width?: number | `${number}%`;
  height?: number;
  /** Corner radius; defaults to input-height/2 for a soft pill. */
  rounded?: number;
  style?: ViewStyle;
};

export function Skeleton({
  width = "100%",
  height = controlHeight.input / 2,
  rounded,
  style,
}: SkeletonProps) {
  return (
    <View
      accessibilityLabel="Loading content"
      style={[styles.block, { width, height, borderRadius: rounded ?? height / 2 }, style]}
    />
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: colors.surface.muted,
    overflow: "hidden",
    borderRadius: radii.sm,
  },
});

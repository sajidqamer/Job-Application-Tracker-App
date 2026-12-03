/**
 * Card — Stage 2, Phase 2.3 (specs/roadmap.md Phase 2.3).
 *
 * The base surface for all card types: white background, large radius,
 * card elevation, standard padding. Renders as a `Pressable` when
 * `onPress` is provided, otherwise a static `View`.
 */
import { Pressable, StyleSheet, type ViewStyle } from "react-native";
import type { ReactNode } from "react";
import { colors, radii, padding, shadowCard } from "@/theme";

export type CardProps = {
  onPress?: () => void;
  /** Style override passthrough (Stage 2 decision D4). */
  style?: ViewStyle;
  children?: ReactNode;
};

export function Card({ onPress, style, children }: CardProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.card, onPress && pressed && styles.pressed, style]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.default,
    borderRadius: radii.lg,
    padding: padding.card,
    overflow: "hidden",
    ...shadowCard,
  },
  pressed: {
    opacity: 0.9,
  },
});

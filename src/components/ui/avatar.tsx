/**
 * Avatar — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Circular profile avatar with an image or initials fallback
 * (reference: header profile pic, profile screen avatar).
 */
import { Image, StyleSheet, Text, View } from "react-native";
import { colors, iconSize, radii, typography } from "@/theme";

export type AvatarSize = "sm" | "md" | "lg";

const sizeMap = {
  sm: iconSize.lg + 8,
  md: iconSize.xl + 16,
  lg: iconSize.xl + 40,
} as const;

type AvatarProps = {
  /** Image URI. Falls back to initials when omitted. */
  source?: string;
  /** Initials for the fallback. */
  initials?: string;
  size?: AvatarSize;
};

export function Avatar({ source, initials, size = "md" }: AvatarProps) {
  const dimension = sizeMap[size];

  return (
    <View
      style={[styles.circle, { width: dimension, height: dimension, borderRadius: dimension / 2 }]}
    >
      {source ? (
        <Image source={{ uri: source }} style={styles.image} accessibilityLabel="Profile photo" />
      ) : (
        <Text style={[styles.initials, { fontSize: typography.label.fontSize }]}>{initials}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    backgroundColor: colors.primary.light,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: radii.full,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  initials: {
    color: colors.primary.default,
    fontFamily: typography.label.fontFamily,
  },
});

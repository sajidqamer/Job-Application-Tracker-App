/**
 * LoadingIndicator — Stage 2, Phase 2.6 (specs/roadmap.md Phase 2.6).
 *
 * Centered spinner with an optional label, for data-loading surfaces.
 */
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { colors, space, typography } from "@/theme";

type LoadingIndicatorProps = {
  /** Optional text under the spinner, e.g. "Loading applications…". */
  label?: string;
};

export function LoadingIndicator({ label }: LoadingIndicatorProps) {
  return (
    <View accessibilityRole="progressbar" style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary.default} />
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    gap: space.md,
    paddingVertical: space.xxxl,
  },
  label: {
    ...typography.body,
    color: colors.text.secondary,
  },
});

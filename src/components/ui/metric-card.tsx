/**
 * MetricCard — Stage 2, Phase 2.3 (specs/roadmap.md Phase 2.3).
 *
 * The dashboard metric tiles ("24 Total", "12 Applied", …): pastel
 * tinted background from `colors.metricTints`, icon in the tint's
 * deep accent, big value, small label.
 */
import { StyleSheet, Text, View, type ViewStyle } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { colors, radii, padding, shadowCard, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

export type MetricTint = keyof typeof colors.metricTints;

type MetricCardProps = {
  icon: LucideIcon;
  /** Metric value, e.g. "24". */
  value: string;
  /** Metric label, e.g. "Total". */
  label: string;
  tint: MetricTint;
  /** Style override passthrough (Stage 2 decision D4). */
  style?: ViewStyle;
};

export function MetricCard({ icon, value, label, tint, style }: MetricCardProps) {
  const palette = colors.metricTints[tint];

  return (
    <View style={[styles.card, { backgroundColor: palette.bg }, style]}>
      <Icon icon={icon} size="lg" color={palette.icon} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.md,
    padding: padding.cardLg,
    gap: space.xs,
    // Left-aligned content stack (icon, value, label) per the reference;
    // cards in a row keep equal height and their content starts at the top.
    alignItems: "flex-start",
    justifyContent: "flex-start",
    alignSelf: "stretch",
    ...shadowCard,
  },
  value: {
    ...typography.pageTitle,
    color: colors.text.primary,
  },
  label: {
    ...typography.caption,
    color: colors.text.secondary,
  },
});

/**
 * StatusBadge — Stage 2, Phase 2.4 (specs/roadmap.md Phase 2.4).
 *
 * The four semantic application-status badges from the reference
 * (Applied, Interview, Offer, Rejected), each a pill with a tinted
 * background + deep text color pair from `colors.status`.
 *
 * The status union is the Stage 5 domain type `ApplicationStatus`
 * (tech-stack.md §6) — imported from `@/types` since the stub union
 * (validation.md 2.4.2) was replaced in Stage 5.
 */
import { StyleSheet, Text, View } from "react-native";
import { colors, radii, space, typography } from "@/theme";
import type { ApplicationStatus } from "@/types";

type StatusBadgeProps = {
  status: ApplicationStatus;
  /** `sm` for compact contexts (dashboard lists), `md` default. */
  size?: "sm" | "md";
};

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const palette = colors.status[status];

  return (
    <View
      accessibilityRole="text"
      accessibilityLabel={`Status: ${status}`}
      style={[styles.pill, size === "sm" && styles.pillSm, { backgroundColor: palette.bg }]}
    >
      <Text style={[styles.label, size === "sm" && styles.labelSm, { color: palette.text }]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: "flex-start",
    borderRadius: radii.full,
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
  },
  pillSm: {
    paddingHorizontal: space.sm,
  },
  label: {
    ...typography.label,
    color: colors.text.primary,
  },
  labelSm: {
    fontSize: typography.caption.fontSize,
    lineHeight: typography.caption.lineHeight,
  },
});

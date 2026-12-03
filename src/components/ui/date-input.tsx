/**
 * DateInput — Stage 2, Phase 2.2 (specs/roadmap.md Phase 2.2).
 *
 * Reference's "Application Date" field: calendar glyph + read-only
 * display of a formatted date. Opens a picker in Stage 7 via `onPress`
 * (no picker library at Stage 2 — decision D5).
 */
import { Pressable, StyleSheet, Text } from "react-native";
import { Calendar } from "lucide-react-native";
import { colors, radii, controlHeight, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

export type DateInputProps = {
  label?: string;
  /** ISO date or formatted display string; empty shows the placeholder. */
  value?: string;
  placeholder?: string;
  onPress?: () => void;
};

export function DateInput({ label, value, placeholder = "Select date", onPress }: DateInputProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? "Select date"}
      accessibilityState={{ disabled: !onPress }}
      onPress={onPress}
      disabled={!onPress}
      style={[styles.field, !value && styles.placeholderField]}
    >
      <Icon icon={Calendar} size="sm" color={colors.text.tertiary} />
      <Text style={[styles.text, !value && styles.placeholderText]}>{value ?? placeholder}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
    minHeight: controlHeight.input,
    paddingHorizontal: space.lg,
    borderRadius: radii.sm,
    backgroundColor: colors.surface.default,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  text: {
    ...typography.body,
    color: colors.text.primary,
  },
  placeholderField: {
    borderColor: colors.border.default,
  },
  placeholderText: {
    color: colors.text.tertiary,
  },
});

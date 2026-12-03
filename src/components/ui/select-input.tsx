/**
 * SelectInput — Stage 2, Phase 2.2 (specs/roadmap.md Phase 2.2).
 *
 * Reference's "Company" field: read-only display of the selected
 * option + trailing chevron; `onPress` opens the bottom sheet from
 * Phase 2.5 (sheet placeholder wiring until that lands).
 */
import { Pressable, StyleSheet, Text } from "react-native";
import { ChevronDown } from "lucide-react-native";
import { colors, radii, controlHeight, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

export type SelectInputProps = {
  label?: string;
  /** Currently selected option label. */
  value?: string;
  placeholder?: string;
  onPress?: () => void;
};

export function SelectInput({ label, value, placeholder = "Select", onPress }: SelectInputProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ?? "Select"}
      accessibilityState={{ disabled: !onPress }}
      onPress={onPress}
      disabled={!onPress}
      style={styles.field}
    >
      <Text style={[styles.text, !value && styles.placeholderText]}>{value ?? placeholder}</Text>
      <Icon icon={ChevronDown} size="sm" color={colors.text.tertiary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  placeholderText: {
    color: colors.text.tertiary,
  },
});

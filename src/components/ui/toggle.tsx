/**
 * Toggle — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Switch control for settings (notification preferences, theme).
 * Colors from tokens: purple when on, border gray when off.
 */
import { StyleSheet, Switch, Text, View } from "react-native";
import { colors, space, typography } from "@/theme";

type ToggleProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  /** Optional inline label rendered left of the switch. */
  label?: string;
  disabled?: boolean;
};

export function Toggle({ value, onValueChange, label, disabled }: ToggleProps) {
  return (
    <View style={styles.row}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Switch
        accessibilityRole="switch"
        accessibilityState={{ checked: value, disabled: !!disabled }}
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ true: colors.primary.default, false: colors.border.default }}
        thumbColor={colors.surface.default}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  label: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
});

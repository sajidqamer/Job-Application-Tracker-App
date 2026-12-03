/**
 * Checkbox — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Accessible checkbox with label; used for the sign-up terms
 * acknowledgement (Stage 4).
 */
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Check } from "lucide-react-native";
import { colors, iconSize, radii, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

type CheckboxProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
};

export function Checkbox({ checked, onCheckedChange, label, disabled }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      style={({ pressed }) => [styles.row, pressed && disabled !== true && styles.pressed]}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked ? <Icon icon={Check} size="sm" color={colors.text.inverse} /> : null}
      </View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  pressed: {
    opacity: 0.85,
  },
  box: {
    width: iconSize.lg,
    height: iconSize.lg,
    borderRadius: radii.sm / 2,
    borderWidth: 1.5,
    borderColor: colors.border.default,
    backgroundColor: colors.surface.default,
    alignItems: "center",
    justifyContent: "center",
  },
  boxChecked: {
    backgroundColor: colors.primary.default,
    borderColor: colors.primary.default,
  },
  label: {
    ...typography.body,
    color: colors.text.primary,
    flexShrink: 1,
  },
});

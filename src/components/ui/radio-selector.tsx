/**
 * RadioSelector — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Accessible radio group for single-choice options (e.g. work type
 * chips in the add-application form).
 */
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radii, space, typography } from "@/theme";

export type RadioOption<T extends string> = {
  value: T;
  label: string;
};

type RadioSelectorProps<T extends string> = {
  options: RadioOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
};

export function RadioSelector<T extends string>({
  options,
  value,
  onChange,
}: RadioSelectorProps<T>) {
  return (
    <View accessibilityRole="radiogroup" style={styles.group}>
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={option.label}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => [styles.row, pressed && !selected && styles.pressed]}
          >
            <View style={[styles.circle, selected && styles.circleSelected]}>
              {selected ? <View style={styles.dot} /> : null}
            </View>
            <Text style={[styles.label, selected && styles.labelSelected]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    gap: space.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
  },
  pressed: {
    opacity: 0.85,
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: radii.full,
    borderWidth: 1.5,
    borderColor: colors.border.default,
    backgroundColor: colors.surface.default,
    alignItems: "center",
    justifyContent: "center",
  },
  circleSelected: {
    borderColor: colors.primary.default,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: radii.full,
    backgroundColor: colors.primary.default,
  },
  label: {
    ...typography.body,
    color: colors.text.secondary,
  },
  labelSelected: {
    color: colors.text.primary,
  },
});

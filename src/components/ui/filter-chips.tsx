/**
 * FilterChips — Stage 7, plan Group 1 (Phase 7.1 list controls).
 *
 * Horizontal single-select chip row from the reference ("All / Applied /
 * Interview / Offer / Rejected"): the selected chip takes the purple fill
 * with inverse text; unselected chips sit on white surfaces with a
 * hairline border. Overflows scroll horizontally.
 */
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { colors, controlHeight, radii, space, typography } from "@/theme";

export type FilterChip = {
  value: string;
  label: string;
};

type FilterChipsProps = {
  /** Chips to render, in order. */
  options: FilterChip[];
  /** The selected chip's value (single-select). */
  value: string;
  /** Called with the pressed chip's value. */
  onChange: (value: string) => void;
  /** Style override passthrough for the row's content container. */
  style?: StyleProp<ViewStyle>;
};

export function FilterChips({ options, value, onChange, style }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.row, style]}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="button"
            accessibilityLabel={option.label}
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            style={({ pressed }) => [
              styles.chip,
              selected ? styles.chipSelected : styles.chipIdle,
              pressed && !selected && styles.chipPressed,
            ]}
          >
            <Text style={[styles.label, selected ? styles.labelSelected : styles.labelIdle]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: space.sm,
    alignItems: "center",
  },
  chip: {
    minHeight: controlHeight.chip,
    paddingHorizontal: space.lg,
    borderRadius: radii.full,
    alignItems: "center",
    justifyContent: "center",
  },
  chipSelected: {
    backgroundColor: colors.primary.default,
  },
  chipIdle: {
    backgroundColor: colors.surface.default,
    borderWidth: 1,
    borderColor: colors.border.default,
  },
  chipPressed: {
    backgroundColor: colors.primary.light,
  },
  label: {
    ...typography.label,
  },
  labelSelected: {
    color: colors.text.inverse,
  },
  labelIdle: {
    color: colors.text.secondary,
  },
});

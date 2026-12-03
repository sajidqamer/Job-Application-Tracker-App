/**
 * TextField — Stage 2, Phase 2.2 (specs/roadmap.md Phase 2.2).
 *
 * The base input skin shared by every input type: label, optional
 * leading icon, focus border (border.focus token), and an error slot
 * consumed by Stage 4 form wiring. The specialized inputs
 * (password / search / multiline / date / select) compose this.
 *
 * Exported as `TextField` to avoid shadowing the RN `TextInput`.
 */
import { useState, type ReactNode } from "react";
import {
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  View,
  type TextInputProps,
} from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { colors, radii, controlHeight, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

export type TextFieldProps = {
  label?: string;
  /** Leading icon (e.g. calendar glyph in the reference inputs). */
  leadingIcon?: LucideIcon;
  /** Element rendered inside the field, after the input (e.g. visibility toggle). */
  rightSlot?: ReactNode;
  /** Validation error text; renders the error slot in destructive color. */
  error?: string;
} & TextInputProps;

export function TextField({
  label,
  leadingIcon,
  rightSlot,
  error,
  style,
  ...inputProps
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View
        style={[styles.field, focused && !error && styles.fieldFocused, error && styles.fieldError]}
      >
        {leadingIcon ? (
          <Icon
            icon={leadingIcon}
            size="sm"
            color={focused ? colors.primary.default : colors.text.tertiary}
          />
        ) : null}
        <RNTextInput
          placeholderTextColor={colors.text.tertiary}
          accessibilityLabel={label}
          {...inputProps}
          onFocus={(e) => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
          style={styles.input}
        />
        {rightSlot}
      </View>
      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: space.xs,
  },
  label: {
    ...typography.label,
    color: colors.text.secondary,
  },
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
  fieldFocused: {
    borderColor: colors.border.focus,
  },
  fieldError: {
    borderColor: colors.destructive.default,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
    paddingVertical: 0,
  },
  error: {
    ...typography.caption,
    color: colors.destructive.text,
  },
});

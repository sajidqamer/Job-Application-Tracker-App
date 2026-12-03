/**
 * MultilineInput — Stage 2, Phase 2.2 (specs/roadmap.md Phase 2.2).
 *
 * Reference's notes field ("Scheduled for technical interview..."):
 * multiline TextField with a taller min height and top-aligned text.
 */
import { StyleSheet, type TextInputProps } from "react-native";
import { TextField, type TextFieldProps } from "@/components/ui/text-input";
import { controlHeight } from "@/theme";

export type MultilineInputProps = Omit<TextFieldProps, "leadingIcon" | "rightSlot"> & {
  minHeight?: number;
};

export function MultilineInput({
  style,
  minHeight,
  ...props
}: MultilineInputProps & TextInputProps) {
  return (
    <TextField
      multiline
      textAlignVertical="top"
      {...props}
      style={[multilineStyles.field, { minHeight: minHeight ?? controlHeight.input * 2 }, style]}
    />
  );
}

const multilineStyles = StyleSheet.create({
  field: {
    paddingTop: 12,
    paddingBottom: 12,
  },
});

/**
 * PasswordInput — Stage 2, Phase 2.2 (specs/roadmap.md Phase 2.2).
 *
 * Wraps `TextField` with `secureTextEntry` and an eye/eye-off
 * visibility toggle inside the field (reference sign-in screen).
 */
import { useState } from "react";
import { Pressable } from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import { colors } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";
import { TextField, type TextFieldProps } from "@/components/ui/text-input";

export type PasswordInputProps = Omit<TextFieldProps, "secureTextEntry" | "leadingIcon">;

export function PasswordInput({ style, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      secureTextEntry={!visible}
      autoCapitalize="none"
      {...props}
      style={style}
      rightSlot={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? "Hide password" : "Show password"}
          onPress={() => setVisible((v) => !v)}
          hitSlop={8}
        >
          <Icon icon={visible ? EyeOff : Eye} size="sm" color={colors.text.tertiary} />
        </Pressable>
      }
    />
  );
}

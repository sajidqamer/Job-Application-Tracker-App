/**
 * SearchInput — Stage 2, Phase 2.2 (specs/roadmap.md Phase 2.2).
 *
 * Reference's search field ("Search jobs or companies..."): leading
 * magnifier icon and a clear button when text is present.
 */
import { Pressable } from "react-native";
import { Search, X } from "lucide-react-native";
import { colors } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";
import { TextField, type TextFieldProps } from "@/components/ui/text-input";

export type SearchInputProps = Omit<TextFieldProps, "leadingIcon" | "rightSlot" | "autoCapitalize">;

export function SearchInput({ value, style, onChangeText, ...props }: SearchInputProps) {
  return (
    <TextField
      value={value}
      onChangeText={onChangeText}
      returnKeyType="search"
      autoCapitalize="none"
      leadingIcon={Search}
      {...props}
      style={style}
      rightSlot={
        value ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => onChangeText?.("")}
            hitSlop={8}
          >
            <Icon icon={X} size="sm" color={colors.text.tertiary} />
          </Pressable>
        ) : null
      }
    />
  );
}

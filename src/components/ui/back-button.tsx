/**
 * BackButton — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Circular chevron-left button for detail/add/edit screens (reference
 * headers); navigates back by default via `expo-router`.
 */
import { Pressable, StyleSheet, type ViewStyle } from "react-native";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import { colors, iconSize } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

type BackButtonProps = {
  /** Custom press handler; defaults to `router.back()`. */
  onPress?: () => void;
};

export function BackButton({ onPress }: BackButtonProps) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Go back"
      onPress={onPress ?? (() => router.back())}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Icon icon={ChevronLeft} size="md" color={colors.text.primary} />
    </Pressable>
  );
}

const BUTTON_SIZE = iconSize.xl + 8;

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: colors.surface.default,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.85,
  } as ViewStyle,
});

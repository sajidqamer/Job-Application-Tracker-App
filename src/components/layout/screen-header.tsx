import { StyleSheet, Text, View } from "react-native";

import { BackButton } from "@/components/ui";
import { colors, space, typography } from "@/theme";

type ScreenHeaderProps = {
  /** Page title shown next to the back button. */
  title: string;
  /** Custom back handler; defaults to `router.back()` (via `BackButton`). */
  onBack?: () => void;
};

/**
 * Screen header for pushed screens — Stage 3, Phase 3.5.
 *
 * The standard non-tab header: circular back button + page title, token
 * styled. Every pushed screen (detail / add / edit / settings) renders
 * this instead of a native header (which stays hidden on the root Stack).
 * Screens with trailing actions compose them next to the title in their
 * own stage.
 */
export function ScreenHeader({ title, onBack }: ScreenHeaderProps) {
  return (
    <View style={styles.row}>
      <BackButton onPress={onBack} />
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: space.md,
  },
  title: {
    ...typography.sectionHeading,
    color: colors.text.primary,
    flex: 1,
  },
});

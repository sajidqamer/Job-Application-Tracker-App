/**
 * Divider — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Hairline separator using the border token.
 */
import { StyleSheet, View } from "react-native";
import { colors } from "@/theme";

export function Divider() {
  return <View style={styles.line} />;
}

const styles = StyleSheet.create({
  line: {
    height: StyleSheet.hairlineWidth,
    alignSelf: "stretch",
    backgroundColor: colors.border.default,
  },
});

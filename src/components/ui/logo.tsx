/**
 * Logo — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * App/company logo wrapper: renders a sized image when a URI is
 * given, otherwise a letter-mark placeholder on the primary tint.
 * Company logo assets arrive with Stage 5 mock data.
 */
import { Image, StyleSheet, Text, View } from "react-native";
import { colors, radii, typography } from "@/theme";

type LogoProps = {
  /** Logo image URI. Falls back to the letter mark. */
  source?: string;
  /** Letter mark (e.g. "G" for Google). */
  letter?: string;
  /** Box dimension in points. */
  size?: number;
};

export function Logo({ source, letter, size = 44 }: LogoProps) {
  return (
    <View style={[styles.box, { width: size, height: size, borderRadius: radii.sm }]}>
      {source ? (
        <Image source={{ uri: source }} style={styles.image} accessibilityLabel="Logo" />
      ) : (
        <Text style={[styles.letter, { fontSize: size * 0.5 }]}>{letter}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.primary.light,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  letter: {
    color: colors.primary.default,
    fontFamily: typography.pageTitle.fontFamily,
  },
});

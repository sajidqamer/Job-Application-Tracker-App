import { StyleSheet, View } from "react-native";

/**
 * Placeholder layout for the authentication route group (Stage 0, Phase 0.4).
 *
 * Screens for this group are added in Stage 4 — see specs/roadmap.md Stage 4.
 * Kept as a trivial view so Expo Router registers the group without crashing.
 */
export default function AuthLayout() {
  return <View style={styles.placeholder} />;
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
  },
});

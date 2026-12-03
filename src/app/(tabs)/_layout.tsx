import { StyleSheet, View } from "react-native";

/**
 * Placeholder layout for the main application route group (Stage 0, Phase 0.4).
 *
 * The bottom tab navigator (Home, Applications, Companies, Profile) is
 * implemented in Stage 3 — see specs/roadmap.md Phase 3.2. Kept as a trivial
 * view so Expo Router registers the group without crashing.
 */
export default function TabsLayout() {
  return <View style={styles.placeholder} />;
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
  },
});

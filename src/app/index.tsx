import { StyleSheet, Text, View } from "react-native";

// Path-alias proof (Stage 0, Phase 0.2): resolves `@/*` → `./src/*`.
// Remove together with src/types/index.ts in Stage 5 when real domain types land.
import "@/types";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

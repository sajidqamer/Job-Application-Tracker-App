/**
 * Dev-only Screen-container demo — Stage 3, Phase 3.4 verification.
 *
 * Proves the two container behaviors validation.md checks for:
 * safe-area insets (top padding under the status bar) and keyboard
 * avoidance (type into the input with the soft keyboard open — the
 * input must stay reachable, not covered). Reach it at `/screen`
 * during development; not part of production navigation.
 */
import { View } from "react-native";

import { Screen } from "@/components/layout";
import { TextField } from "@/components/ui";
import { space } from "@/theme";

export default function ScreenDemo() {
  return (
    <Screen keyboardAvoiding>
      <View style={{ flex: 1 }} />
      <TextField
        label="Keyboard demo"
        placeholder="Focus me — the field must stay above the keyboard"
      />
      <View style={{ height: space.lg }} />
    </Screen>
  );
}

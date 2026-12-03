import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, padding } from "@/theme";

type ScreenProps = {
  /** Render children in a ScrollView (content grows beyond the viewport). */
  scrollable?: boolean;
  /** Remove the default horizontal screen padding (edge-to-edge content). */
  noPadding?: boolean;
  /**
   * Keep content reachable above the keyboard. iOS pads by the keyboard
   * height; Android relies on the system resize behavior (Expo's default
   * `softwareKeyboardLayoutMode: "resize"`), so no extra wrapping there.
   */
  keyboardAvoiding?: boolean;
  /** Applied to the inner content container (after the base screen styles). */
  contentContainerStyle?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

/**
 * Reusable screen container — Stage 3, Phase 3.4 (specs/roadmap.md 3.4).
 *
 * Owns everything every screen shares: lavender background from the theme,
 * safe-area top/bottom insets, the standard horizontal screen padding, and
 * optional scrolling + keyboard avoidance. Screens never set their own
 * safe-area logic or background color.
 */
export function Screen({
  scrollable = false,
  noPadding = false,
  keyboardAvoiding = false,
  contentContainerStyle,
  children,
}: ScreenProps) {
  const insets = useSafeAreaInsets();

  const screenStyle: StyleProp<ViewStyle> = [
    styles.screen,
    !noPadding && styles.horizontalPadding,
    { paddingTop: insets.top, paddingBottom: insets.bottom },
    contentContainerStyle,
  ];

  if (keyboardAvoiding) {
    const behavior = Platform.OS === "ios" ? "padding" : undefined;
    children = (
      <KeyboardAvoidingView style={styles.flex} behavior={behavior}>
        {children}
      </KeyboardAvoidingView>
    );
  }

  if (scrollable) {
    return (
      <ScrollView
        style={styles.flex}
        contentContainerStyle={screenStyle}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }

  return <View style={screenStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  horizontalPadding: {
    paddingHorizontal: padding.screen,
  },
  screen: {
    backgroundColor: colors.background.default,
    flex: 1,
  },
});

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

import { colors, padding, space } from "@/theme";

type ScreenProps = {
  /** Render children in a ScrollView (content grows beyond the viewport). */
  scrollable?: boolean;
  /** Remove the default horizontal screen padding (edge-to-edge content). */
  noPadding?: boolean;
  /**
   * Keep content reachable above the keyboard. iOS pads by the keyboard
   * height (RN has no system resize on iOS). Android gets no KAV layer:
   * Expo's default `softwareKeyboardLayoutMode: resize` (app.json unset)
   * already shrinks the window, and the system scrolls the focused input
   * into view inside the ScrollView. An extra KAV "height" layer here
   * fights the resize and leaves text hidden behind the keypad.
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

  // The system insets alone leave content cramped: flush under the status
  // bar and (on devices whose window stops above the nav area, where the
  // bottom inset reads 0) flush against the tab bar. So the screen always
  // adds one `space.lg` of its own beyond the insets.
  const insetsStyle: StyleProp<ViewStyle> = {
    paddingTop: insets.top + space.lg,
    paddingBottom: insets.bottom + space.lg,
  };

  if (keyboardAvoiding && Platform.OS === "ios") {
    children = (
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        {children}
      </KeyboardAvoidingView>
    );
  }

  if (scrollable) {
    // The content container must NOT carry `flex: 1` — a fixed-height
    // container cannot grow past the viewport and the ScrollView would
    // never scroll. Background and insets go on the ScrollView itself.
    return (
      <ScrollView
        style={[styles.flex, styles.screen]}
        contentContainerStyle={[
          !noPadding && styles.horizontalPadding,
          insetsStyle,
          contentContainerStyle,
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    );
  }

  const screenStyle: StyleProp<ViewStyle> = [
    styles.screen,
    !noPadding && styles.horizontalPadding,
    insetsStyle,
    contentContainerStyle,
  ];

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

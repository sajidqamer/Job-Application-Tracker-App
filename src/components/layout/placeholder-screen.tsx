import { StyleSheet, Text, View } from "react-native";

import { Screen } from "./screen";
import { ScreenHeader } from "./screen-header";
import { colors, typography } from "@/theme";

type PlaceholderScreenProps = {
  /** Title shown for the route — usually the eventual page title. */
  title: string;
  /**
   * Render the Phase 3.5 back-button header (detail / add / edit /
   * settings screens). Tab screens omit it — the tab bar is their chrome.
   */
  back?: boolean;
};

/**
 * Stage 3 scaffolding (Phase 3.1): minimal centered-title placeholder so
 * every planned route is navigable before its stage builds real content
 * (roadmap Stage 3 acceptance). Renders inside the Phase 3.4 `Screen`
 * container; pushed screens add the Phase 3.5 back-header. Each
 * placeholder is replaced screen by screen in Stages 4 and 6–9; this
 * component is deleted at Stage 11 latest if any remain.
 */
export function PlaceholderScreen({ title, back = false }: PlaceholderScreenProps) {
  return (
    <Screen>
      {back ? <ScreenHeader title={title} /> : null}
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  title: {
    ...typography.pageTitle,
    color: colors.text.secondary,
  },
});

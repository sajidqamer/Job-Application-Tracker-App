/**
 * SectionHeading — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Group header ("Recent Applications", "Application Timeline") with an
 * optional trailing action ("View All →").
 */
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, space, typography } from "@/theme";

type SectionHeadingProps = {
  title: string;
  /** Optional trailing action label, e.g. "View All". */
  actionLabel?: string;
  onActionPress?: () => void;
};

export function SectionHeading({ title, actionLabel, onActionPress }: SectionHeadingProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {actionLabel ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          onPress={onActionPress}
          style={styles.action}
        >
          <Text style={styles.actionText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    ...typography.sectionHeading,
    color: colors.text.primary,
  },
  action: {
    paddingVertical: space.xs,
  },
  actionText: {
    ...typography.label,
    color: colors.primary.default,
  },
});

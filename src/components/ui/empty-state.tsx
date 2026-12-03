/**
 * EmptyState — Stage 2, Phase 2.6 (specs/roadmap.md Phase 2.6).
 *
 * "No applications yet"-style placeholder: icon, title, body, and an
 * optional call-to-action button (composes Button + Icon).
 */
import { StyleSheet, Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { colors, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  body?: string;
  /** Optional CTA label, e.g. "Add Application". */
  actionLabel?: string;
  onActionPress?: () => void;
};

export function EmptyState({ icon, title, body, actionLabel, onActionPress }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBubble}>
        <Icon icon={icon} size="xl" color={colors.primary.default} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {body ? <Text style={styles.body}>{body}</Text> : null}
      {actionLabel ? (
        <Button variant="primary" label={actionLabel} onPress={onActionPress} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: space.md,
    paddingVertical: space.xxxl,
    alignSelf: "stretch",
  },
  iconBubble: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary.light,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    ...typography.sectionHeading,
    color: colors.text.primary,
  },
  body: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: "center",
  },
});

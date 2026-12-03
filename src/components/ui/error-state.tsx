/**
 * ErrorState — Stage 2, Phase 2.6 (specs/roadmap.md Phase 2.6).
 *
 * Destructive-colored error placeholder with a retry action
 * (composes Button + Icon).
 */
import { StyleSheet, Text, View } from "react-native";
import { CircleAlert } from "lucide-react-native";
import { colors, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";
import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  title: string;
  body?: string;
  /** e.g. "Try Again". */
  retryLabel?: string;
  onRetry?: () => void;
};

export function ErrorState({ title, body, retryLabel, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBubble}>
        <Icon icon={CircleAlert} size="xl" color={colors.destructive.default} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {body ? <Text style={styles.body}>{body}</Text> : null}
      {retryLabel ? <Button variant="outline" label={retryLabel} onPress={onRetry} /> : null}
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
    backgroundColor: colors.destructive.light,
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

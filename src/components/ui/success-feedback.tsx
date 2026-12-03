/**
 * SuccessFeedback — Stage 2, Phase 2.6 (specs/roadmap.md Phase 2.6).
 *
 * Green check + title/body confirmation, for completed actions
 * (e.g. "Application saved").
 */
import { StyleSheet, Text, View } from "react-native";
import { CircleCheck } from "lucide-react-native";
import { colors, space, typography } from "@/theme";
import { Icon } from "@/components/ui/icon-wrapper";

type SuccessFeedbackProps = {
  title: string;
  body?: string;
};

export function SuccessFeedback({ title, body }: SuccessFeedbackProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBubble}>
        <Icon icon={CircleCheck} size="xl" color={colors.status.applied.text} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {body ? <Text style={styles.body}>{body}</Text> : null}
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
    backgroundColor: colors.status.applied.bg,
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

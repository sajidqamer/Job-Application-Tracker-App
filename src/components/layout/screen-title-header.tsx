/**
 * ScreenTitleHeader — Stage 7, plan Group 1 (tab-screen header).
 *
 * The tab screens' header per the reference: page title + optional
 * subtitle on the left, one optional trailing icon action on the right
 * (e.g. Plus → add route). Pushed screens keep `ScreenHeader`
 * (back-button-only, unchanged).
 */
import { StyleSheet, Text, View } from "react-native";
import type { LucideIcon } from "lucide-react-native";

import { Button } from "@/components/ui";
import { colors, space, typography } from "@/theme";

type ScreenTitleHeaderProps = {
  /** Page title ("Applications", "Companies"). */
  title: string;
  /** Optional line under the title ("Track your job applications."). */
  subtitle?: string;
  /** Optional trailing icon action (e.g. Plus). */
  actionIcon?: LucideIcon;
  /** Handler for the trailing icon action. */
  onActionPress?: () => void;
};

export function ScreenTitleHeader({
  title,
  subtitle,
  actionIcon,
  onActionPress,
}: ScreenTitleHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.heading}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {actionIcon ? (
        <Button variant="iconButton" icon={actionIcon} onPress={onActionPress} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  heading: {
    flex: 1,
    gap: space.xs,
  },
  title: {
    ...typography.pageTitle,
    color: colors.text.primary,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.secondary,
  },
});

/**
 * CompanyCard — Stage 2, Phase 2.3 (specs/roadmap.md Phase 2.3).
 *
 * The reference's companies grid tile: centered logo slot, company
 * name, application count, last-application date. Composes `Card`.
 */
import { StyleSheet, Text, View } from "react-native";
import type { ReactNode } from "react";
import { colors, space, typography } from "@/theme";
import { Card } from "@/components/ui/card";

export type CompanyCardProps = {
  /** Company logo node (image or initials fallback — assets arrive in Stage 5). */
  logo?: ReactNode;
  name: string;
  /** e.g. "24 applications". */
  applicationCount: string;
  /** e.g. "Last: Sep 15". */
  lastApplicationDate: string;
  onPress?: () => void;
};

export function CompanyCard({
  logo,
  name,
  applicationCount,
  lastApplicationDate,
  onPress,
}: CompanyCardProps) {
  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.center}>
        <View style={[styles.logo, styles.logoBg]}>{logo}</View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.meta}>{applicationCount}</Text>
        <Text style={styles.date}>{lastApplicationDate}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
  },
  center: {
    alignItems: "center",
    gap: space.xs,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    marginBottom: space.xs,
    backgroundColor: colors.primary.light,
    alignItems: "center",
    justifyContent: "center",
  },
  logoBg: {
    backgroundColor: colors.primary.light,
  },
  name: {
    ...typography.label,
    color: colors.text.primary,
  },
  meta: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  date: {
    ...typography.caption,
    color: colors.text.tertiary,
  },
});

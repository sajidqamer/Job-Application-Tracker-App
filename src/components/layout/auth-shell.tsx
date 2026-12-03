/**
 * AuthShell — Stage 4 (Phase 4.1 / 4.1b).
 *
 * Shared layout for the (auth) screens: centered hero (logo bubble, title,
 * subtitle) above a form container, keyboard-aware. Keeps sign-in and
 * sign-up visually identical without duplicating markup.
 */
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, radii, space, typography } from "@/theme";
import { Screen } from "@/components/layout/screen";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <Screen keyboardAvoiding>
      <View style={styles.screen}>
        <View style={styles.hero}>
          <View style={styles.logoBubble}>
            <Text style={styles.logoText}>JT</Text>
          </View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
        <View style={styles.form}>{children}</View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
  },
  hero: {
    alignItems: "center",
    gap: space.sm,
    marginBottom: space.xxl,
  },
  logoBubble: {
    width: 72,
    height: 72,
    borderRadius: radii.xl,
    backgroundColor: colors.primary.light,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: space.sm,
  },
  logoText: {
    ...typography.displayHeading,
    color: colors.primary.default,
  },
  title: {
    ...typography.pageTitle,
    color: colors.text.primary,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: "center",
  },
  form: {
    gap: space.md,
  },
});

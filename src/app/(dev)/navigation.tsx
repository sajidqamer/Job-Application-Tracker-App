/**
 * Dev-only navigation demo — Stage 3, Phase 3.5 verification.
 *
 * One tap to every planned route: tabs, auth placeholders, detail pushes,
 * add-screen modals (D5), edit pushes, and settings screens. Reach it at
 * `/navigation` during development; not part of production navigation.
 */
import { StyleSheet, View } from "react-native";
import { useRouter, type Href } from "expo-router";

import { Screen } from "@/components/layout";
import { Button, SectionHeading } from "@/components/ui";
import { space } from "@/theme";

const ROUTE_SECTIONS: {
  heading: string;
  routes: { label: string; href: Href }[];
}[] = [
  {
    heading: "Tabs",
    routes: [
      { label: "Home", href: "/home" },
      { label: "Applications", href: "/applications" },
      { label: "Companies", href: "/companies" },
      { label: "Profile", href: "/profile" },
    ],
  },
  {
    heading: "Auth (Stage 4)",
    routes: [
      { label: "Sign In", href: "/sign-in" },
      { label: "Sign Up", href: "/sign-up" },
      { label: "Forgot Password", href: "/forgot-password" },
    ],
  },
  {
    heading: "Detail (push)",
    routes: [
      { label: "Application Detail", href: "/applications/1" },
      { label: "Company Detail", href: "/companies/1" },
    ],
  },
  {
    heading: "Add (modal)",
    routes: [
      { label: "Add Application", href: "/applications/add" },
      { label: "Add Company", href: "/companies/add" },
    ],
  },
  {
    heading: "Edit (push)",
    routes: [
      { label: "Edit Application", href: "/applications/edit/1" },
      { label: "Edit Company", href: "/companies/edit/1" },
    ],
  },
  {
    heading: "Settings (push)",
    routes: [
      { label: "Personal Information", href: "/settings/personal-information" },
      { label: "Change Password", href: "/settings/change-password" },
      { label: "Notification Preferences", href: "/settings/notification-preferences" },
      { label: "App Preferences", href: "/settings/preferences" },
    ],
  },
];

export default function NavigationDemo() {
  const router = useRouter();

  return (
    <Screen scrollable>
      <SectionHeading title="Navigation Demo" />
      {ROUTE_SECTIONS.map((section) => (
        <View key={section.heading} style={styles.section}>
          <SectionHeading title={section.heading} />
          {section.routes.map((route) => (
            <Button
              key={route.label}
              label={route.label}
              variant="outline"
              onPress={() => router.push(route.href)}
              style={styles.button}
            />
          ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  button: {
    marginBottom: space.sm,
  },
  section: {
    marginBottom: space.lg,
    marginTop: space.md,
  },
});

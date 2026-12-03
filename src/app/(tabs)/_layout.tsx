import { Redirect, Tabs } from "expo-router";
import { Building2, FileText, Home, User } from "lucide-react-native";
import { ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, controlHeight, iconSize, typography } from "@/theme";
import { useMockSession } from "@/features/auth";

/**
 * Bottom tab navigator for the main application route group (Stage 3).
 *
 * Phase 3.3 (plan Group 4) skins the bar: one Lucide icon family per tab,
 * active/inactive tints from `colors.tabBar`, background, bar height from
 * `controlHeight.tabBar`, and Inter labels from the typography tokens.
 * No design values are defined here — everything comes from `@/theme`.
 */
export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { session } = useMockSession();

  // Phase 4.2 — the tab group is protected: signed-out users are kept on
  // sign-in, whatever tab route they try to reach (deep links included).
  if (!session) {
    return <Redirect href="/sign-in" />;
  }

  const tabBarStyle: ViewStyle = {
    backgroundColor: colors.tabBar.background,
    height: controlHeight.tabBar + insets.bottom,
    paddingBottom: insets.bottom,
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabBar.active,
        tabBarInactiveTintColor: colors.tabBar.inactive,
        tabBarStyle,
        tabBarLabelStyle: {
          fontFamily: typography.label.fontFamily,
          fontSize: typography.label.fontSize,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Home size={iconSize.md} color={color} strokeWidth={focused ? 2.4 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="applications"
        options={{
          title: "Applications",
          tabBarIcon: ({ color, focused }) => (
            <FileText size={iconSize.md} color={color} strokeWidth={focused ? 2.4 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="companies"
        options={{
          title: "Companies",
          tabBarIcon: ({ color, focused }) => (
            <Building2 size={iconSize.md} color={color} strokeWidth={focused ? 2.4 : 2} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <User size={iconSize.md} color={color} strokeWidth={focused ? 2.4 : 2} />
          ),
        }}
      />
    </Tabs>
  );
}

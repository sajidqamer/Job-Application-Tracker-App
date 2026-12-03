import { Tabs } from "expo-router";

/**
 * Bottom tab navigator for the main application route group (Stage 3, Phase 3.2).
 *
 * Four tabs per the plan: Home, Applications, Companies, Profile. Headers are
 * disabled here — tab screens are plain `Screen` containers for now, and real
 * per-screen headers arrive with the domain stages (4, 6–9). Icons, labels,
 * and the styled tab bar skin land in Phase 3.3 (plan Group 4); this phase
 * proves tab switching works.
 */
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="applications" options={{ title: "Applications" }} />
      <Tabs.Screen name="companies" options={{ title: "Companies" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}

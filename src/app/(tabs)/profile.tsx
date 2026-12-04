/**
 * Profile — Stage 4, Phase 4.3 (specs/roadmap.md Phase 4.3).
 *
 * Profile card: avatar, name, email, and a sign-out returning to sign-in.
 * Phase 8.3: the card now reads the real Better Auth session; markup and
 * visuals are unchanged from the Stage 4 mock. Settings screens were cut
 * by the roadmap scope reduction (2026-12-03); avatar upload lands in
 * Part B (Phase 9.3).
 */
import { StyleSheet, Text, View } from "react-native";
import { LogOut } from "lucide-react-native";
import { colors, space, typography } from "@/theme";
import { Screen } from "@/components/layout";
import { Avatar, Button, Card } from "@/components/ui";
import { useSession } from "@/features/auth";

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function ProfileScreen() {
  const { session, signOut } = useSession();

  // The sign-out navigation is owned by the tab-group guard: once the
  // session clears, the guard redirects to sign-in (the same path that
  // covers deep links and session expiration). Navigating here as well
  // raced the guard and remounted sign-in twice — a visible flash.
  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Card style={styles.card}>
          <Avatar initials={initialsOf(session?.name ?? "")} size="lg" />
          <Text style={styles.name}>{session?.name ?? ""}</Text>
          <Text style={styles.email}>{session?.email ?? ""}</Text>
        </Card>
        <Button variant="outline" icon={LogOut} label="Sign Out" onPress={handleSignOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    gap: space.lg,
  },
  card: {
    alignItems: "center",
    gap: space.xs,
    paddingVertical: space.xl,
  },
  name: {
    ...typography.sectionHeading,
    color: colors.text.primary,
    marginTop: space.md,
  },
  email: {
    ...typography.body,
    color: colors.text.secondary,
  },
});

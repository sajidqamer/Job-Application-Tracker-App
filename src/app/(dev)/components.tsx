/**
 * Dev-only component showcase — Stage 2 decision D2.
 *
 * Renders every shared component variant/state for visual verification
 * ("build and verify components individually", roadmap). Not part of
 * production navigation; kept out of the shipped app at closeout or
 * retained as an internal tool (decided in plan.md Group 7).
 */
import { ScrollView, StyleSheet, View, Text } from "react-native";
import { Plus, Briefcase, Bell } from "lucide-react-native";
import {
  Button,
  StatusBadge,
  TextField,
  PasswordInput,
  SearchInput,
  MultilineInput,
  DateInput,
  SelectInput,
  type ButtonVariant,
  type ApplicationStatus,
} from "@/components/ui";
import { colors, space, typography } from "@/theme";

const buttonVariants: ButtonVariant[] = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "iconButton",
];

const statuses: ApplicationStatus[] = ["applied", "interview", "offer", "rejected"];

export default function Components() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.section}>Buttons — variants</Text>
      {buttonVariants.map((variant) => (
        <Button
          key={variant}
          variant={variant}
          label={variant === "iconButton" ? undefined : variant}
          icon={variant === "primary" ? Plus : variant === "iconButton" ? Bell : undefined}
          onPress={() => undefined}
        />
      ))}

      <Text style={styles.section}>Buttons — fullWidth + icon</Text>
      <Button
        variant="primary"
        label="Add Application"
        icon={Plus}
        fullWidth
        onPress={() => undefined}
      />
      <Button
        variant="outline"
        label="Google Careers"
        icon={Briefcase}
        fullWidth
        onPress={() => undefined}
      />

      <Text style={styles.section}>Buttons — states</Text>
      <Button variant="primary" label="Disabled" disabled onPress={() => undefined} />
      <Button variant="primary" label="Loading" loading onPress={() => undefined} />
      <Button variant="iconButton" icon={Bell} loading onPress={() => undefined} />

      <Text style={styles.section}>Status badges</Text>
      <View style={styles.badgeRow}>
        {statuses.map((status) => (
          <StatusBadge key={status} status={status} />
        ))}
      </View>
      <View style={styles.badgeRow}>
        {statuses.map((status) => (
          <StatusBadge key={status} status={status} size="sm" />
        ))}
      </View>

      <Text style={styles.section}>Inputs</Text>
      <TextField label="Job Title" placeholder="Frontend Developer" />
      <TextField
        label="Job Title (error)"
        placeholder="Frontend Developer"
        error="Job title is required"
      />
      <PasswordInput label="Password" placeholder="Enter your password" />
      <SearchInput label="Search" placeholder="Search jobs or companies..." />
      <MultilineInput label="Notes (Optional)" placeholder="Scheduled for technical interview..." />
      <DateInput label="Application Date" value="Sep 15, 2025" />
      <SelectInput label="Status" value="Interview" />

      <View style={styles.spacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  content: {
    padding: space.xl,
    gap: space.md,
  },
  section: {
    ...typography.sectionHeading,
    color: colors.text.primary,
    marginTop: space.lg,
  },
  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: space.sm,
  },
  spacer: {
    height: space.xxxl,
  },
});

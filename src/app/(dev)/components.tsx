/**
 * Dev-only component showcase — Stage 2 decision D2.
 *
 * Renders every shared component variant/state for visual verification
 * ("build and verify components individually", roadmap). Not part of
 * production navigation; kept out of the shipped app at closeout or
 * retained as an internal tool (decided in plan.md Group 7).
 */
import { useState } from "react";
import { ScrollView, StyleSheet, View, Text } from "react-native";
import {
  Plus,
  Briefcase,
  Bell,
  Trophy,
  Calendar,
  User,
  Globe,
  Bell as BellIcon,
  Trash2,
  Inbox,
} from "lucide-react-native";
import {
  Button,
  StatusBadge,
  TextField,
  PasswordInput,
  SearchInput,
  MultilineInput,
  DateInput,
  SelectInput,
  Card,
  MetricCard,
  ApplicationCard,
  CompanyCard,
  SettingsCard,
  Avatar,
  Logo,
  Divider,
  SectionHeading,
  BackButton,
  Toggle,
  Checkbox,
  RadioSelector,
  Modal,
  BottomSheet,
  ConfirmationDialog,
  LoadingIndicator,
  Skeleton,
  EmptyState,
  ErrorState,
  SuccessFeedback,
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

const workTypeOptions = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
];

export default function Components() {
  const [showModal, setShowModal] = useState(false);
  const [showSheet, setShowSheet] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [toggleValue, setToggleValue] = useState(true);
  const [checked, setChecked] = useState(false);
  const [radioValue, setRadioValue] = useState<string | undefined>("remote");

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

      <Text style={styles.section}>Cards — base + metric</Text>
      <Card>
        <Text style={{ ...typography.body, color: colors.text.primary }}>Standard card</Text>
      </Card>
      <View style={styles.metricRow}>
        <MetricCard icon={Briefcase} value="24" label="Total" tint="lavender" style={{ flex: 1 }} />
        <MetricCard icon={Bell} value="12" label="Applied" tint="green" style={{ flex: 1 }} />
        <MetricCard
          icon={Calendar}
          value="7"
          label="Interviews"
          tint="orange"
          style={{ flex: 1 }}
        />
        <MetricCard icon={Trophy} value="2" label="Offers" tint="red" style={{ flex: 1 }} />
      </View>

      <Text style={styles.section}>Cards — application</Text>
      <ApplicationCard
        jobTitle="Frontend Developer"
        company="Google"
        workType="Remote"
        employmentType="Full-time"
        appliedAt="Sep 15, 2025"
        status="interview"
        logo={<Text style={styles.logoText}>G</Text>}
        onPress={() => undefined}
      />

      <Text style={styles.section}>Cards — company</Text>
      <CompanyCard
        name="Google"
        applicationCount="24 applications"
        lastApplicationDate="Last: Sep 15"
        logo={<Text style={styles.logoText}>G</Text>}
        onPress={() => undefined}
      />

      <Text style={styles.section}>Cards — settings rows</Text>
      <Card style={{ paddingVertical: 0 }}>
        <SettingsCard icon={User} label="Personal Information" divider />
        <SettingsCard icon={BellIcon} label="Notification Preferences" divider />
        <SettingsCard icon={Globe} label="Theme" value="Light" />
      </Card>

      <Text style={styles.section}>Other shared components</Text>
      <View style={styles.rowWrap}>
        <Avatar initials="AM" size="lg" />
        <Avatar initials="AM" />
        <Avatar initials="AM" size="sm" />
        <Logo letter="G" />
      </View>
      <SectionHeading
        title="Recent Applications"
        actionLabel="View All"
        onActionPress={() => undefined}
      />
      <BackButton onPress={() => undefined} />
      <Divider />
      <Toggle value={toggleValue} onValueChange={setToggleValue} label="Notification Preferences" />
      <Checkbox
        checked={checked}
        onCheckedChange={setChecked}
        label="I agree to the Terms &amp; Conditions"
      />
      <RadioSelector options={workTypeOptions} value={radioValue} onChange={setRadioValue} />

      <Text style={styles.section}>Overlays</Text>
      <Button variant="outline" label="Open Modal" onPress={() => setShowModal(true)} />
      <Button variant="outline" label="Open Bottom Sheet" onPress={() => setShowSheet(true)} />
      <Button
        variant="destructive"
        label="Delete Application"
        icon={Trash2}
        onPress={() => setShowDialog(true)}
      />

      <Modal visible={showModal} onClose={() => setShowModal(false)}>
        <SectionHeading title="Modal" />
        <Text style={styles.bodyText}>Centered white card over the scrim.</Text>
        <Button variant="primary" label="Close" onPress={() => setShowModal(false)} />
      </Modal>

      <BottomSheet visible={showSheet} onClose={() => setShowSheet(false)}>
        <SectionHeading title="Bottom Sheet" />
        <Text style={styles.bodyText}>Slide-up panel with drag handle.</Text>
        <Button variant="secondary" label="Close" onPress={() => setShowSheet(false)} />
      </BottomSheet>

      <ConfirmationDialog
        visible={showDialog}
        title="Delete Application"
        message="This application and its timeline history will be permanently removed. This cannot be undone."
        confirmLabel="Delete"
        onCancel={() => setShowDialog(false)}
        onConfirm={() => setShowDialog(false)}
      />

      <Text style={styles.section}>Feedback components</Text>
      <LoadingIndicator label="Loading applications…" />
      <Skeleton width="100%" height={24} />
      <Skeleton width="100%" height={24} style={{ opacity: 0.7 }} />
      <Skeleton width="60%" height={24} style={{ opacity: 0.4 }} />
      <EmptyState
        icon={Inbox}
        title="No applications yet"
        body="Track your first opportunity to see it here."
        actionLabel="Add Application"
        onActionPress={() => undefined}
      />
      <ErrorState
        title="Something went wrong"
        body="We couldn't load your applications."
        retryLabel="Try Again"
        onRetry={() => undefined}
      />
      <SuccessFeedback title="Application saved" body="Your changes have been updated." />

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
  metricRow: {
    flexDirection: "row",
    gap: space.sm,
  },
  rowWrap: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: space.md,
  },
  bodyText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  logoText: {
    color: colors.primary.default,
    ...typography.sectionHeading,
    textAlign: "center",
  },
  spacer: {
    height: space.xxxl,
  },
});

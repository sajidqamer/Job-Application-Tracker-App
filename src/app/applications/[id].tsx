/**
 * Application detail — Stage 7, roadmap Phase 7.3 (+ 7.4 delete flow,
 * plan Group 4).
 *
 * Detail block (initials logo, job title, company, status badge, meta
 * rows, notes card, quick links), the status-update sheet (atomic
 * `updateStatus` → timeline refetch), the chronological timeline, and the
 * confirmed delete (confirmation dialog → back; the list refreshes on
 * focus). Header composes `ScreenHeader` with trailing destructive icon —
 * `ScreenHeader` itself is not extended (plan Group 4).
 */
import { useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Calendar,
  CircleDollarSign,
  ExternalLink,
  Globe,
  MapPin,
  Trash2,
  type LucideIcon,
} from "lucide-react-native";

import { Screen, ScreenHeader } from "@/components/layout";
import {
  BottomSheet,
  Button,
  Card,
  ConfirmationDialog,
  EmptyState,
  ErrorState,
  Icon,
  Logo,
  RadioSelector,
  SectionHeading,
  Skeleton,
  StatusBadge,
  type RadioOption,
} from "@/components/ui";
import {
  EMPLOYMENT_TYPE_LABELS,
  WORK_TYPE_LABELS,
  formatDate,
  initialsOf,
} from "@/domain/application";
import { Timeline } from "@/features/applications/timeline";
import { useApplicationDetail } from "@/features/applications/use-application-detail";
import { colors, space, typography } from "@/theme";
import type { ApplicationStatus } from "@/types";

const STATUS_OPTIONS: RadioOption<ApplicationStatus>[] = [
  { value: "applied", label: "Applied" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "rejected", label: "Rejected" },
];

/** Salary display (plan D7): range + currency, single bound, or "—". */
function formatSalary(min?: number, max?: number, currency?: string): string {
  if (min != null && max != null) return `${min}–${max} ${currency ?? ""}`.trim();
  if (min != null) return `${min}+ ${currency ?? ""}`.trim();
  if (max != null) return `up to ${max} ${currency ?? ""}`.trim();
  return "—";
}

export default function ApplicationDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    application,
    company,
    events,
    loading,
    error,
    refresh,
    updatingStatus,
    updateStatus,
    deleteApplication,
  } = useApplicationDetail(id);

  const [statusSheetOpen, setStatusSheetOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  if (error) {
    return (
      <Screen>
        <ScreenHeader title="Application" />
        <ErrorState
          title="Couldn't load this application"
          body="Something went wrong while reading the record. Please try again."
          retryLabel="Retry"
          onRetry={() => {
            void refresh();
          }}
        />
      </Screen>
    );
  }

  if (loading) {
    return (
      <Screen>
        <ScreenHeader title="Application" />
        <View style={styles.stack}>
          <Skeleton height={72} rounded={16} />
          <Skeleton height={180} rounded={16} />
          <Skeleton height={20} rounded={8} style={styles.skeletonHeading} />
          <Skeleton height={120} rounded={16} />
        </View>
      </Screen>
    );
  }

  if (!application) {
    return (
      <Screen>
        <ScreenHeader title="Application" />
        <EmptyState
          icon={ExternalLink}
          title="Application not found"
          body="This application may have been deleted."
          actionLabel="Back to Applications"
          onActionPress={() => router.back()}
        />
      </Screen>
    );
  }

  const companyName = company?.name ?? "Unknown company";
  const currentStatusOption = STATUS_OPTIONS.find((option) => option.value === application.status);

  const confirmDelete = async () => {
    setDeleteDialogOpen(false);
    const ok = await deleteApplication();
    if (ok) router.back(); // the list refreshes on focus
  };

  return (
    <Screen scrollable>
      {/* Header row: back + title, trailing destructive icon (ScreenHeader is
        not extended — composed here per plan Group 4). */}
      <View style={styles.headerRow}>
        {/* flex: 1 wrapper bounds ScreenHeader's row so its flex title
          truncates instead of pushing the delete icon off-screen. */}
        <View style={styles.headerTitle}>
          <ScreenHeader title={application.jobTitle} />
        </View>
        <Button
          variant="iconButton"
          icon={Trash2}
          iconColor={colors.text.inverse}
          style={{ backgroundColor: colors.destructive.default }}
          onPress={() => {
            setDeleteDialogOpen(true);
          }}
        />
      </View>

      <View style={styles.stack}>
        {/* Detail block */}
        <View style={styles.titleBlock}>
          <Logo letter={initialsOf(companyName)} size={52} />
          <View style={styles.titleText}>
            <Text style={styles.jobTitle}>{application.jobTitle}</Text>
            <Text style={styles.companyName}>{companyName}</Text>
          </View>
          <StatusBadge status={application.status} />
        </View>

        {/* Status update row — opens the sheet; atomic append visible after. */}
        <Card>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Change status"
            accessibilityState={{ selected: true }}
            onPress={() => {
              setStatusSheetOpen(true);
            }}
            style={styles.statusRow}
          >
            <Text style={styles.metaLabel}>Status</Text>
            <Text style={styles.statusValue}>
              {currentStatusOption?.label ?? application.status}
            </Text>
          </Pressable>
        </Card>

        {/* Meta rows */}
        <Card>
          <View style={styles.metaList}>
            <MetaRow icon={MapPin} label="Location" value={application.location ?? "—"} />
            <MetaRow
              icon={CircleDollarSign}
              label="Salary"
              value={formatSalary(
                application.salaryMin,
                application.salaryMax,
                application.salaryCurrency,
              )}
            />
            <MetaRow
              icon={ExternalLink}
              label="Work Type"
              value={WORK_TYPE_LABELS[application.workType]}
            />
            <MetaRow
              icon={ExternalLink}
              label="Employment Type"
              value={EMPLOYMENT_TYPE_LABELS[application.employmentType]}
            />
            <MetaRow icon={Calendar} label="Applied" value={formatDate(application.appliedAt)} />
          </View>
        </Card>

        {/* Quick links */}
        {application.jobUrl || company?.websiteUrl ? (
          <Card>
            <View style={styles.metaList}>
              {application.jobUrl ? (
                <LinkRow icon={ExternalLink} label="View job posting" url={application.jobUrl} />
              ) : null}
              {company?.websiteUrl ? (
                <LinkRow icon={Globe} label="Company website" url={company.websiteUrl} />
              ) : null}
            </View>
          </Card>
        ) : null}

        {/* Notes */}
        {application.notes ? (
          <View style={styles.gap}>
            <SectionHeading title="Notes" />
            <Card>
              <Text style={styles.notes}>{application.notes}</Text>
            </Card>
          </View>
        ) : null}

        {/* Timeline */}
        <View style={styles.gap}>
          <SectionHeading title="Application Timeline" />
          <Timeline events={events} />
        </View>
      </View>

      {/* Status sheet: radios — selecting updates atomically, then closes. */}
      <BottomSheet
        visible={statusSheetOpen}
        onClose={() => {
          setStatusSheetOpen(false);
        }}
      >
        <Text style={styles.sheetTitle}>Update status</Text>
        <RadioSelector
          options={STATUS_OPTIONS}
          value={application.status}
          onChange={(status) => {
            setStatusSheetOpen(false);
            void updateStatus(status);
          }}
        />
        {updatingStatus ? <Text style={styles.updating}>Updating...</Text> : null}
      </BottomSheet>

      {/* Delete (7.4): confirmed; message states the timeline goes with it. */}
      <ConfirmationDialog
        visible={deleteDialogOpen}
        title="Delete Application"
        message="This permanently removes the application and its timeline events. This cannot be undone."
        confirmLabel="Delete"
        onCancel={() => {
          setDeleteDialogOpen(false);
        }}
        onConfirm={() => {
          void confirmDelete();
        }}
      />
    </Screen>
  );
}

function MetaRow({ icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <View style={styles.metaRow}>
      <Icon icon={icon} size="sm" color={colors.text.tertiary} />
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}

function LinkRow({ icon, label, url }: { icon: LucideIcon; label: string; url: string }) {
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={label}
      onPress={() => {
        void Linking.openURL(url);
      }}
      style={styles.metaRow}
    >
      <Icon icon={icon} size="sm" color={colors.primary.default} />
      <Text style={[styles.metaLabel, styles.linkLabel]}>{label}</Text>
      <Text style={[styles.metaValue, styles.linkLabel]} numberOfLines={1}>
        {url}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  headerTitle: {
    flex: 1,
  },
  stack: {
    gap: space.lg,
    marginTop: space.xl,
  },
  titleBlock: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.md,
  },
  titleText: {
    flex: 1,
    gap: 2,
  },
  jobTitle: {
    ...typography.sectionHeading,
    color: colors.text.primary,
  },
  companyName: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statusValue: {
    ...typography.body,
    color: colors.primary.default,
  },
  metaList: {
    gap: space.md,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space.sm,
  },
  metaLabel: {
    ...typography.label,
    color: colors.text.secondary,
  },
  metaValue: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
    textAlign: "right",
  },
  linkLabel: {
    color: colors.primary.default,
  },
  notes: {
    ...typography.body,
    color: colors.text.primary,
  },
  sheetTitle: {
    ...typography.sectionHeading,
    color: colors.text.primary,
    marginBottom: space.md,
  },
  updating: {
    ...typography.caption,
    color: colors.text.tertiary,
    marginTop: space.md,
  },
  skeletonHeading: {
    width: "40%",
  },
  gap: {
    gap: space.sm,
  },
});

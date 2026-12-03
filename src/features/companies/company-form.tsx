/**
 * Shared company form — Stage 7, roadmap Phase 7.6 (plan Group 6).
 *
 * One presentational implementation used by both the add and edit routes
 * (7.6 "edit reuses the form"). Validation comes from `companyFormSchema`
 * (D3); the caller supplies prefill values, the busy flag and the submit
 * label, and renders any save error itself.
 */
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { StyleSheet, View } from "react-native";

import { Button, MultilineInput, TextField } from "@/components/ui";
import { companyFormSchema, type CompanyFormValues } from "@/features/companies/schemas";
import type { CompanyFormInitialValues } from "@/features/companies/use-company-form";
import { space } from "@/theme";

export interface CompanyFormProps {
  defaultValues: CompanyFormInitialValues;
  submitting: boolean;
  onSubmit: (values: CompanyFormValues) => void;
  submitLabel: string;
}

export function CompanyForm({
  defaultValues,
  submitting,
  onSubmit,
  submitLabel,
}: CompanyFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companyFormSchema),
    defaultValues,
  });

  return (
    <View style={styles.stack}>
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <TextField
            label="Company Name"
            placeholder="e.g. Acme Corp"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="websiteUrl"
        render={({ field, fieldState }) => (
          <TextField
            label="Website (optional)"
            placeholder="https://..."
            autoCapitalize="none"
            keyboardType="url"
            value={field.value ?? ""}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="location"
        render={({ field }) => (
          <TextField
            label="Location (optional)"
            placeholder="e.g. Berlin or Remote"
            value={field.value ?? ""}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />

      <Controller
        control={control}
        name="notes"
        render={({ field }) => (
          <MultilineInput
            label="Notes (optional)"
            placeholder="Anything worth remembering about this company..."
            value={field.value ?? ""}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />

      <Button
        variant="primary"
        fullWidth
        label={submitLabel}
        onPress={handleSubmit(onSubmit)}
        loading={submitting || isSubmitting}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: space.lg,
  },
});

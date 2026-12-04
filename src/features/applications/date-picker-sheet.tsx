/**
 * DatePickerSheet — Stage 7, roadmap Phase 7.2 (plan Group 3, D-referenced
 * risk check resolved by the /date-picker probe).
 *
 * The probe showed `@expo/ui/community/datetime-picker`'s inline
 * presentation renders glitched inside Expo Go on Android, while its
 * default `presentation="dialog"` opens the native Material 3 dialog
 * cleanly. So:
 * - Android: mounting the picker with the default dialog presentation
 *   opens the native dialog; the component is unmounted on select/dismiss
 *   (the documented contract). No custom sheet.
 * - iOS: `presentation` is ignored (always inline), so the picker is
 *   embedded in the shared BottomSheet with a Done button.
 */
import { Platform, StyleSheet, Text } from "react-native";
import { DateTimePicker } from "@expo/ui/community/datetime-picker";

import { BottomSheet, Button } from "@/components/ui";
import { colors, space, typography } from "@/theme";

type DatePickerSheetProps = {
  visible: boolean;
  onClose: () => void;
  /** Current value as a Date. */
  value: Date;
  /** Called with the picked date's ISO string. */
  onChange: (iso: string) => void;
};

export function DatePickerSheet({ visible, onClose, value, onChange }: DatePickerSheetProps) {
  if (Platform.OS === "ios") {
    return (
      <BottomSheet visible={visible} onClose={onClose}>
        <Text style={styles.sheetTitle}>Select date</Text>
        <DateTimePicker
          mode="date"
          presentation="inline"
          value={value}
          onValueChange={(_event, date) => {
            onChange(date.toISOString());
          }}
        />
        <Button variant="primary" fullWidth label="Done" onPress={onClose} />
      </BottomSheet>
    );
  }

  // Android: the dialog opens on mount; unmount on select or dismiss.
  if (!visible) return null;
  return (
    <DateTimePicker
      mode="date"
      value={value}
      onValueChange={(_event, date) => {
        onChange(date.toISOString());
        onClose();
      }}
      onDismiss={onClose}
    />
  );
}

const styles = StyleSheet.create({
  sheetTitle: {
    ...typography.sectionHeading,
    color: colors.text.primary,
    marginBottom: space.md,
  },
});

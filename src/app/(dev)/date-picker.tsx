/**
 * Dev-only @expo/ui DateTimePicker probe — plan Group 3 risk check.
 *
 * Verifies the community DateTimePicker (`@expo/ui/community/datetime-picker`)
 * renders and reports selections inside Expo Go before the add-application
 * form builds its date-picker sheet around it. Reachable at `/date-picker`
 * in development only; deleted once the Group 3 date-picker sheet lands.
 */
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { DateTimePicker } from "@expo/ui/community/datetime-picker";

import { Screen } from "@/components/layout";
import { space, typography, colors } from "@/theme";

export default function DatePickerProbe() {
  const [selected, setSelected] = useState<Date | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Screen scrollable>
      <View style={styles.stack}>
        <Text style={styles.title}>DateTimePicker probe</Text>

        {/* Android default presentation is a native dialog: mount → dialog
          opens → unmount in response to select/dismiss. */}
        <Text style={styles.heading}>Dialog presentation (Android default)</Text>
        <Text style={styles.result}>
          {selected ? selected.toISOString() : "Nothing selected yet"}
        </Text>
        <Text
          style={styles.link}
          onPress={() => {
            setDialogOpen(true);
          }}
        >
          Open date dialog
        </Text>
        {dialogOpen ? (
          <DateTimePicker
            mode="date"
            value={selected ?? new Date()}
            onValueChange={(_event, date) => {
              setDialogOpen(false);
              setSelected(date);
            }}
            onDismiss={() => {
              setDialogOpen(false);
            }}
          />
        ) : null}

        {/* Inline presentation — what a BottomSheet would embed. */}
        <Text style={styles.heading}>Inline presentation</Text>
        <DateTimePicker
          mode="date"
          presentation="inline"
          value={selected ?? new Date()}
          onValueChange={(_event, date) => {
            setSelected(date);
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: {
    gap: space.lg,
  },
  title: {
    ...typography.pageTitle,
    color: colors.text.primary,
  },
  heading: {
    ...typography.sectionHeading,
    color: colors.text.primary,
  },
  result: {
    ...typography.body,
    color: colors.text.secondary,
  },
  link: {
    ...typography.body,
    color: colors.primary.default,
    textDecorationLine: "underline",
  },
});

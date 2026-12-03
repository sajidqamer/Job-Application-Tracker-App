/**
 * BottomSheet — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * Bottom-anchored sheet over React Native Modal: drag handle, scrim
 * dismiss, slide-up animation. Used by the select input (Stage 2)
 * and status update flow (Stage 7). Plain Modal animation — no
 * gesture/reanimated drag until a concrete need appears (D5).
 */
import { Modal as RNModal, Pressable, StyleSheet, View, type ViewStyle } from "react-native";
import type { ReactNode } from "react";
import { colors, radii, shadowOverlay, space } from "@/theme";

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children?: ReactNode;
  /** Style override for the sheet panel. */
  style?: ViewStyle;
};

export function BottomSheet({ visible, onClose, children, style }: BottomSheetProps) {
  return (
    <RNModal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close sheet"
        onPress={onClose}
        style={styles.scrim}
      >
        <Pressable accessibilityRole="none" onPress={() => undefined} style={[styles.sheet, style]}>
          <View style={styles.handle} />
          {children}
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: colors.overlay.scrim,
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: colors.surface.default,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    padding: space.xl,
    paddingBottom: space.xxxl,
    ...shadowOverlay,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border.default,
    marginBottom: space.md,
  },
});

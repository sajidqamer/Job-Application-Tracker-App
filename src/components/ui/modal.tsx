/**
 * Modal — Stage 2, Phase 2.5 (specs/roadmap.md Phase 2.5).
 *
 * React Native Modal wrapper with the reference's overlay treatment:
 * dimmed scrim, white centered card (radii.xl), no magic numbers —
 * consumers provide content.
 */
import { Modal as RNModal, Pressable, StyleSheet, type ViewStyle } from "react-native";
import type { ReactNode } from "react";
import { colors, radii, shadowOverlay, space } from "@/theme";

type ModalProps = {
  visible: boolean;
  onClose: () => void;
  /** Rendered inside the white centered card. */
  children?: ReactNode;
  /** Style override for the card. */
  style?: ViewStyle;
};

export function Modal({ visible, onClose, children, style }: ModalProps) {
  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close dialog"
        onPress={onClose}
        style={styles.scrim}
      >
        <Pressable accessibilityRole="none" onPress={() => undefined} style={[styles.card, style]}>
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
    alignItems: "center",
    justifyContent: "center",
    padding: space.xxl,
  },
  card: {
    alignSelf: "stretch",
    backgroundColor: colors.surface.default,
    borderRadius: radii.xl,
    padding: space.xxl,
    ...shadowOverlay,
  },
});

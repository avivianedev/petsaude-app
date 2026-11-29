import { colors, radius, sizes, spacing, typography } from '@/theme/tokens';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

type FeedbackType = 'success' | 'error' | 'warning';

type FeedbackBannerProps = {
  variant: FeedbackType;
  message: string;
  icon: React.ReactNode;
  onConfirm?: () => void;
  visible: boolean;
};

export const FeedbackBanner = ({
  variant,
  message,
  icon,
  onConfirm,
  visible,
}: FeedbackBannerProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <Pressable onPress={() => setIsOpen(true)}>
        <Text>Abrir modal</Text>
      </Pressable>
      <Modal
        visible={isOpen}
        animationType='slide'
        transparent={true}
        onRequestClose={() => setIsOpen(false)}
      >
        <View style={styles.modalBg}>
          <View style={[styles.modalContainer, styles[variant]]}>
            <View style={styles.sectionIcon}>
              <View style={[styles[`button_${variant}`], styles.icon]}>
                {icon}
              </View>
              <Text accessibilityRole='alert' style={styles.text}>
                {message}
              </Text>
            </View>
            <Pressable
              style={[styles.btn, styles[`button_${variant}`]]}
              onPress={onConfirm}
            >
              <Text style={styles.text}>OK</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xxl,
    paddingVertical: spacing.xxl,
    gap: spacing.md,
    height: 200,
  },
  modalBg: {
    width: '100%',
    paddingHorizontal: spacing.md,
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    borderTopLeftRadius: radius.md,
    borderTopRightRadius: radius.md,
  },
  success: { backgroundColor: colors.primary },
  error: { backgroundColor: colors.danger },
  warning: { backgroundColor: colors.warning },
  icon: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionIcon: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xxs,
  },
  text: {
    ...typography.headingMd,
    color: colors.textOnPrimary,
    textAlign: 'center',
    width: 'auto',
  },
  btn: {
    width: 100,
    borderWidth: sizes.inputBorderWidth,
    borderColor: colors.textOnPrimary,
    color: colors.textOnPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.xl,
    minHeight: sizes.minTouchTarget,
    backgroundColor: colors.primaryDark,
  },
  button_success: { backgroundColor: colors.primaryDark },
  button_error: { backgroundColor: colors.bgCardDanger },
  button_warning: { backgroundColor: colors.warning },
});

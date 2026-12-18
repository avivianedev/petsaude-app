import { colors, radius, spacing, typography } from '@/theme/tokens';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenHeader } from '../ScreenHeader';

type ErrorVariant = 'error' | 'notFound';

type ErrorStateProps = {
  message: string;
  icon: React.ReactNode;
  variant?: ErrorVariant;
};

export const ErrorState = ({ message, icon, variant }: ErrorStateProps) => {
  return (
    <View style={styles.container}>
      <ScreenHeader title='Perfil do Pet' />

      <View style={styles.content}>
        <View style={[styles.bgIcon, variant === 'error' && styles.error]}>
          {icon}
        </View>
        <Text style={styles.text}>{message}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    paddingVertical: spacing.xxl,
    gap: spacing.xl,
  },
  content: { justifyContent: 'center', marginTop: spacing.xl, gap: spacing.xl },
  bgIcon: {
    flexDirection: 'row',
    backgroundColor: colors.primarySurface,
    height: 96,
    width: 96,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  text: {
    ...typography.headingSm,
    textAlign: 'center',
    color: colors.text,
  },
  error: { backgroundColor: colors.dangerSurface },
});

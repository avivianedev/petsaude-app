import { colors, radius, spacing, typography } from '@/theme/tokens';
import { StyleSheet, Text, View } from 'react-native';

type ChipProps = {
  label: string;
};

export const Chip = ({ label }: ChipProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    padding: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  chipText: { ...typography.bodyMd, color: colors.text },
});

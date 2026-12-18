import { colors, typography } from '@/theme/tokens';
import { StyleSheet, Text } from 'react-native';

type EmptyStateProps = {
  message: string;
};

export const EmptyState = ({ message }: EmptyStateProps) => {
  return <Text style={styles.text}>{message}</Text>;
};

const styles = StyleSheet.create({
  text: { ...typography.bodyMd, color: colors.textSecondary },
});

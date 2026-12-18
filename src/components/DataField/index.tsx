import { colors, fontFamily, typography } from '@/theme/tokens';
import { StyleSheet, Text, View } from 'react-native';

type DataFieldProps = {
  label: string;
  value: string | null;
};

export const DataField = ({ label, value }: DataFieldProps) => {
  return (
    <View style={styles.Tabcontent}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, value === null && styles.textDisabled]}>
        {value ?? 'Não informado'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  Tabcontent: { width: '50%' },
  label: {
    ...typography.bodySm,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    fontFamily: fontFamily.extraBold,
  },
  value: { ...typography.headingMd, color: colors.text },
  textDisabled: {
    color: colors.textDisabled,
  },
});

import { colors, radius, spacing, typography } from '@/theme/tokens';
import { router } from 'expo-router';
import { Plus } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export const AddPetCard = () => {
  return (
    <View style={styles.card}>
      <Pressable
        style={styles.btn}
        onPress={() => router.dismissTo('/register')}
      >
        <Plus color={colors.textOnPrimary} />
      </Pressable>

      <Text style={styles.text}>Adicionar Novo Pet</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderColor: colors.textOnPrimarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    width: 160,
    height: 210,
    gap: spacing.xs,
    backgroundColor: 'transparent',
    borderRadius: radius.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderWidth: 2,

    borderStyle: 'dashed',
  },
  btn: {
    backgroundColor: colors.primaryDark,
    width: 50,
    height: 50,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'transparent',
  },

  text: {
    ...typography.headingMd,
    color: colors.textOnPrimary,
    textAlign: 'center',
  },
});

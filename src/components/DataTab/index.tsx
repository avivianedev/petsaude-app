import { formatDisplayDate } from '@/domain/date';
import { formatNeutered } from '@/domain/formatNeutered';
import { Pet } from '@/repositories/petRepository';
import { colors, radius, shadows, spacing } from '@/theme/tokens';
import { StyleSheet, View } from 'react-native';
import { DataField } from '../DataField';

type DataTabProps = {
  pet: Pet;
};

export const DataTab = ({ pet }: DataTabProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <DataField label='Espécie' value={pet.especie} />
        <DataField label='Sexo' value={pet.sexo} />
      </View>

      <View style={styles.row}>
        <DataField
          label='Nascimento'
          value={pet.data_nascimento && formatDisplayDate(pet.data_nascimento)}
        />
        <DataField label='Pelagem' value={pet.pelagem} />
      </View>

      <View style={styles.row}>
        <DataField label='Microchip' value={pet.microchip} />
        <DataField label='Castrado' value={formatNeutered(pet.castrado)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing.xl,
    backgroundColor: colors.surface,
    gap: spacing.xxl,
    borderRadius: radius.lg,
    ...shadows.card,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
});

import { Chip } from '@/components/Chip';
import { DataTab } from '@/components/DataTab';
import { ErrorState } from '@/components/ErrorState';
import { MedicinesTab } from '@/components/MedicinesTab';
import { PetAvatar } from '@/components/PetAvatar';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SegmentedControl } from '@/components/SegmentedControl';
import { VaccinesTab } from '@/components/VaccinesTab';
import { formatDate } from '@/domain/date';
import { formatAge } from '@/domain/formatAge';
import { useGetPet } from '@/hooks/useGetPet';
import { getPhotoUri } from '@/repositories/photoStorage';
import { colors, radius, spacing, typography } from '@/theme/tokens';
import { useLocalSearchParams } from 'expo-router';
import { CircleAlert, PawPrint } from 'lucide-react-native';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

type ProfileTab = 'Vacinas' | 'Medicamentos' | 'Dados';

export default function PetProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const petId = Number(id);
  const { pet, isLoading, error } = useGetPet(petId);
  const today = formatDate(new Date());
  const [option, setOption] = useState<ProfileTab>('Vacinas');

  if (isLoading) return <ActivityIndicator />;
  if (error)
    return (
      <ErrorState
        message='Não foi possível carregar o pet.'
        icon={<CircleAlert color={colors.danger} />}
        variant='error'
      />
    );
  if (!pet)
    return (
      <ErrorState
        message='Pet não encontrado.'
        icon={<PawPrint color={colors.primary} />}
      />
    );

  const age = formatAge(pet.data_nascimento, today);

  const renderTabContent = (tab: ProfileTab) => {
    switch (tab) {
      case 'Vacinas':
        return <VaccinesTab />;

      case 'Medicamentos':
        return <MedicinesTab />;

      case 'Dados':
        return <DataTab pet={pet} />;
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.hero} />
      <ScreenHeader title='Perfil do Pet' />

      <View style={styles.avatarFrame}>
        <PetAvatar name={pet.nome_pet} photoUri={getPhotoUri(pet.foto)} />
      </View>

      <Text style={styles.name}>{pet.nome_pet}</Text>

      <View style={styles.chipListContainer}>
        {pet.raca && <Chip label={pet.raca} />}
        {age && <Chip label={age} />}
        {pet.peso !== null && <Chip label={`${pet.peso} kg`} />}
      </View>

      <View style={styles.segmentedContainer}>
        <SegmentedControl
          options={['Vacinas', 'Medicamentos', 'Dados']}
          onChange={text => setOption(text as ProfileTab)}
          value={option}
        />
      </View>
      {renderTabContent(option)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    paddingVertical: spacing.xxl,
    gap: spacing.md,
  },
  hero: {
    backgroundColor: colors.primaryTintEnd,
    height: 216,
    position: 'absolute',
    left: 0,
    right: 0,
  },
  avatarFrame: {
    borderWidth: 2.5,
    borderColor: colors.primary,
    borderRadius: radius.full,
    width: 150,
    height: 150,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  name: {
    ...typography.displayLg,
    color: colors.text,
    textAlign: 'center',
  },
  chipListContainer: {
    width: '100%',
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  segmentedContainer: {
    backgroundColor: colors.surfaceMuted,
    paddingVertical: spacing.xxs,
    borderRadius: radius.lg,
  },
});

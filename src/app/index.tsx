import { HeroHeader } from '@/components/HeroHeader';
import { PetCarousel } from '@/components/PetCarousel';
import { formatDate } from '@/domain/date';
import { useListPets } from '@/hooks/useListPets';
import { colors, typography } from '@/theme/tokens';
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Index() {
  const { pets } = useListPets();
  const today = formatDate(new Date());
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <HeroHeader>
        <Text style={styles.date}>sexta, 24 de julho</Text>
        <Text style={styles.title}>Olá, Tutor</Text>
        <PetCarousel />
      </HeroHeader>
      <Link href='/register'>Cadastre o seu Pet!</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F1EB',
  },
  date: { ...typography.caption, color: colors.textOnPrimarySoft },
  title: {
    ...typography.displayLg,
    color: colors.textOnPrimary,
    textAlign: 'left',
  },
});

import { HeroHeader } from '@/components/HeroHeader';
import { PetCarousel } from '@/components/PetCarousel';
import { formatWeekdayDate } from '@/domain/date';
import { colors, typography } from '@/theme/tokens';
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const today = new Date();

  return (
    <View style={styles.container}>
      <HeroHeader>
        <Text style={styles.date}>{formatWeekdayDate(today)}</Text>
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

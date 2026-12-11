import { formatDate } from '@/domain/date';
import { formatAge } from '@/domain/formatAge';
import { useListPets } from '@/hooks/useListPets';
import { getPhotoUri } from '@/repositories/photoStorage';
import { colors, radius, shadows, spacing, typography } from '@/theme/tokens';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { AddPetCard } from '../AddPetCard';
import { PetAvatar } from '../PetAvatar';

export const PetCarousel = () => {
  const { pets } = useListPets();
  const today = formatDate(new Date());

  return (
    <View style={styles.carousel}>
      <FlatList
        data={pets}
        renderItem={({ item }) => (
          <View style={styles.card} key={item.id_pet}>
            <View style={styles.avatarFrame}>
              <PetAvatar
                name={item.nome_pet}
                photoUri={getPhotoUri(item.foto)}
              />
            </View>

            <Text style={styles.name}>{item.nome_pet}</Text>
            <View style={styles.details}>
              <Text numberOfLines={1} style={styles.detailText}>
                {item.raca}
              </Text>
              <Text style={styles.detailText}>
                {formatAge(item.data_nascimento, today)}
              </Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>EM DIA</Text>
            </View>
          </View>
        )}
        keyExtractor={item => String(item.id_pet)}
        horizontal={true}
        contentContainerStyle={{ gap: spacing.md }}
        ListFooterComponent={<AddPetCard />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  carousel: {
    padding: spacing.sm,
    width: '100%',
    gap: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },

  card: {
    ...shadows.card,
    borderColor: colors.primary,
    borderWidth: 1,
    alignItems: 'center',
    width: 160,
    height: 210,
    gap: spacing.xs,
    backgroundColor: '#F4FAF9',
    borderRadius: radius.xl,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  avatarFrame: {
    borderWidth: 2.5,
    borderColor: colors.primary,
    borderRadius: radius.full,
    width: 80,
    height: 80,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...typography.headingMd,
  },
  details: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  detailText: {
    ...typography.bodyMd,
    color: colors.textSecondary,
  },
  badge: {
    backgroundColor: colors.primarySurface,
    padding: spacing.xxs,
    marginTop: 'auto',
  },
  badgeText: {
    ...typography.badge,
    color: colors.primary,
  },
});

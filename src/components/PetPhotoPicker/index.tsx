import { colors, radius, spacing, typography } from '@/theme/tokens';
import { Plus } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PetAvatar } from '../PetAvatar';

type PetPhotoPickerProps = {
  name?: string;
  photoUri?: string;
  onPress: () => void;
};

export const PetPhotoPicker = ({
  name,
  photoUri,
  onPress,
}: PetPhotoPickerProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <PetAvatar name={name} photoUri={photoUri} />
        <Pressable
          onPress={onPress}
          accessibilityRole='button'
          accessibilityLabel='Adicionar foto do pet'
          style={styles.btnPlus}
        >
          <Plus color={colors.textOnPrimary} />
        </Pressable>
      </View>
      <Text style={styles.addDescription}>Adicionar foto do pet</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  circle: {
    borderWidth: 5,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: radius.full,
    width: 150,
    height: 150,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnPlus: {
    backgroundColor: colors.primary,
    padding: spacing.sm,
    borderRadius: radius.xl,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  avatar: {
    ...typography.displayLg,
    color: colors.primary,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
  addDescription: {
    ...typography.headingSm,
    marginTop: spacing.xxs,
    color: colors.primary,
  },
});

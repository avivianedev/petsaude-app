import { getPetInitial } from '@/domain/petInitial';
import { colors, radius, typography } from '@/theme/tokens';
import { Image } from 'expo-image';
import { Camera } from 'lucide-react-native';
import { StyleSheet, Text } from 'react-native';

type PetAvatarProps = {
  name?: string;
  photoUri?: string | null;
};

export const PetAvatar = ({ name, photoUri }: PetAvatarProps) => {
  const initial = name && getPetInitial(name);
  if (photoUri)
    return <Image style={styles.image} source={{ uri: photoUri }} />;
  if (initial) return <Text style={styles.avatar}>{initial}</Text>;
  return <Camera color={colors.primary} size={50} />;
};

const styles = StyleSheet.create({
  avatar: {
    ...typography.displayLg,
    color: colors.primary,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.full,
  },
});

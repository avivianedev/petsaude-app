import { colors, radius, spacing, typography } from '@/theme/tokens';
import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenHeaderProps = {
  title: string;
};

export const ScreenHeader = ({ title }: ScreenHeaderProps) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { marginTop: insets.top + spacing.xxs }]}>
      <Pressable
        hitSlop={7}
        onPress={() => router.back()}
        style={styles.circle}
      >
        <ChevronLeft />
      </Pressable>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    flexDirection: 'row',
    borderRadius: radius.full,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    position: 'absolute',
    left: 0,
  },
  title: {
    ...typography.displayMd,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

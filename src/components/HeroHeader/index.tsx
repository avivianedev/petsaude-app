import { radius, spacing } from '@/theme/tokens';
import { ImageBackground } from 'expo-image';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type HeroHeaderProps = {
  children: React.ReactNode;
};

export const HeroHeader = ({ children }: HeroHeaderProps) => {
  const insets = useSafeAreaInsets();
  return (
    <ImageBackground
      style={[styles.image, { paddingTop: insets.top + spacing.md }]}
      source={require('@/assets/images/petsaude-hero-fundo-1x1.png')}
      contentFit='cover'
      contentPosition='top right'
    >
      {children}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  image: {
    width: 'auto',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    borderBottomLeftRadius: radius.xxl,
    borderBottomRightRadius: radius.xxl,
    overflow: 'hidden',
  },
});

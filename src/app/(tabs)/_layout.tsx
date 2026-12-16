import { colors, radius, shadows, spacing } from '@/theme/tokens';
import { Tabs } from 'expo-router';
import { Home, IdCard, PawPrint, SlidersHorizontal } from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.textOnPrimary,
        tabBarInactiveTintColor: colors.textDisabled,
        tabBarStyle: {
          backgroundColor: colors.primaryDark,
          position: 'absolute',
          bottom: 12,
          right: 14,
          left: 14,

          borderRadius: radius.xxl,
          borderTopWidth: 0,
          paddingBottom: spacing.xs,
          height: 60,
          ...shadows.cta,
        },
      }}
    >
      <Tabs.Screen
        name='index'

        options={{
          title: 'Início',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name='pets'
        options={{
          title: 'Pets',
          tabBarIcon: ({ color, size }) => (
            <PawPrint size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name='wallet'
        options={{
          title: 'Carteira',
          headerShown: false,
          tabBarIcon: ({ color, size }) => <IdCard size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name='settings'
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => (
            <SlidersHorizontal size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

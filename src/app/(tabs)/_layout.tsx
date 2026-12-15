import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { ComponentProps } from 'react';
import type { ColorValue } from 'react-native';
import { colors } from '@/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

const icon = (name: IconName) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    return <Ionicons name={name} color={String(color ?? '')} size={size} />;
  };

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.coral,
        tabBarInactiveTintColor: colors.mute,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Today', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="protein" options={{ title: 'Protein', tabBarIcon: icon('add-circle-outline') }} />
      <Tabs.Screen name="shots" options={{ title: 'Shots', tabBarIcon: icon('medkit-outline') }} />
      <Tabs.Screen name="muscle" options={{ title: 'Muscle', tabBarIcon: icon('barbell-outline') }} />
      <Tabs.Screen name="landing" options={{ title: 'Landing', tabBarIcon: icon('airplane-outline') }} />
    </Tabs>
  );
}

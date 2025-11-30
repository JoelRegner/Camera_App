import { Tabs } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="Galleria"
        options={{
          title: 'Galleria',
          tabBarIcon: () => (
            <Image 
              source={require('@/assets/images/Galleria_Kuvake.jpg')} 
              style={{ width: 28, height: 28, borderRadius: 4 }}
              resizeMode="cover"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Kamera"
        options={{
          title: 'Kamera',
          tabBarIcon: () => (
            <Image 
              source={require('@/assets/images/Kamera_Kuvake.jpg')} 
              style={{ width: 28, height: 28, borderRadius: 4 }}
              resizeMode="cover"
            />
          ),
        }}
      />
    </Tabs>
  );
}

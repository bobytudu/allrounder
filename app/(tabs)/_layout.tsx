import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Drawer } from 'expo-router/drawer';
import React from 'react';

export default function DrawerLayout() {
  const colorScheme = useColorScheme();

  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
      }}>
      <Drawer.Screen
        name="index"
        options={{
          title: 'Home',
          drawerLabel: 'Home',
          drawerIcon: ({ color, size }: { color: string; size: number }) => <IconSymbol size={size} name="house.fill" color={color} />,
        }}
      />
      <Drawer.Screen
        name="explore"
        options={{
          title: 'Search Businesses',
          drawerLabel: 'Search Businesses',
          drawerIcon: ({ color, size }: { color: string; size: number }) => <IconSymbol size={size} name="magnifyingglass" color={color} />,
        }}
      />
      <Drawer.Screen
        name="categories"
        options={{
          title: 'Categories',
          drawerLabel: 'Categories',
          drawerIcon: ({ color, size }: { color: string; size: number }) => <IconSymbol size={size} name="tag.fill" color={color} />,
        }}
      />
      <Drawer.Screen
        name="register"
        options={{
          title: 'Register Business',
          drawerLabel: 'Register Business',
          drawerIcon: ({ color, size }: { color: string; size: number }) => <IconSymbol size={size} name="plus.circle.fill" color={color} />,
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: 'My Profile',
          drawerLabel: 'My Profile',
          drawerIcon: ({ color, size }: { color: string; size: number }) => <IconSymbol size={size} name="person.fill" color={color} />,
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Settings',
          drawerLabel: 'Settings',
          drawerIcon: ({ color, size }: { color: string; size: number }) => <IconSymbol size={size} name="gearshape.fill" color={color} />,
        }}
      />
    </Drawer>
  );
}

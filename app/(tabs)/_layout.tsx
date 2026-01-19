
import React from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';
import { NativeTabs, Icon, Label } from 'expo-router/unstable-native-tabs';

export default function TabLayout() {
  if (Platform.OS === 'ios') {
    return (
      <NativeTabs>
        <NativeTabs.Screen
          name="(home)"
          options={{
            title: 'Accueil',
            tabBarIcon: ({ color }) => (
              <Icon ios={{ name: 'house.fill' }} color={color} />
            ),
            tabBarLabel: ({ color }) => <Label color={color}>Accueil</Label>,
          }}
        />
        <NativeTabs.Screen
          name="customers"
          options={{
            title: 'Clients',
            tabBarIcon: ({ color }) => (
              <Icon ios={{ name: 'person.3.fill' }} color={color} />
            ),
            tabBarLabel: ({ color }) => <Label color={color}>Clients</Label>,
          }}
        />
        <NativeTabs.Screen
          name="deployment"
          options={{
            title: 'Deploy',
            tabBarIcon: ({ color }) => (
              <Icon ios={{ name: 'arrow.up.circle.fill' }} color={color} />
            ),
            tabBarLabel: ({ color }) => <Label color={color}>Deploy</Label>,
          }}
        />
        <NativeTabs.Screen
          name="profile"
          options={{
            title: 'Profil',
            tabBarIcon: ({ color }) => (
              <Icon ios={{ name: 'person.fill' }} color={color} />
            ),
            tabBarLabel: ({ color }) => <Label color={color}>Profil</Label>,
          }}
        />
      </NativeTabs>
    );
  }

  // For Android and Web - use Stack without FloatingTabBar
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(home)" />
      <Stack.Screen name="customers" />
      <Stack.Screen name="deployment" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="menu" />
      <Stack.Screen name="contact" />
      <Stack.Screen name="loyalty" />
      <Stack.Screen name="loyalty-card" />
      <Stack.Screen name="promotions" />
    </Stack>
  );
}

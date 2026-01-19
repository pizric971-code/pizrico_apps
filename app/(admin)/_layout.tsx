
import { Stack } from 'expo-router';
import React from 'react';
import { Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/IconSymbol';
import { useTheme } from '@react-navigation/native';
import { authService } from '../services/authService';

export default function AdminLayout() {
  const router = useRouter();
  const { colors } = useTheme();

  const handleLogout = async () => {
    await authService.signOut();
    router.replace('/(auth)/login');
  };

  return (
    <Stack>
      <Stack.Screen 
        name="main" 
        options={{ 
          headerShown: true,
          title: 'Administration',
          headerRight: () => (
            <Pressable onPress={handleLogout}>
              <IconSymbol 
                ios_icon_name="rectangle.portrait.and.arrow.right" 
                android_material_icon_name="logout" 
                size={24} 
                color={colors.text} 
              />
            </Pressable>
          ),
        }} 
      />
      <Stack.Screen 
        name="users" 
        options={{ 
          headerShown: true,
          title: 'Gestion des utilisateurs',
          headerBackTitle: 'Retour'
        }} 
      />
      <Stack.Screen 
        name="campaigns" 
        options={{ 
          headerShown: true,
          title: 'Gestion des campagnes',
          headerBackTitle: 'Retour'
        }} 
      />
      <Stack.Screen 
        name="create-campaign" 
        options={{ 
          headerShown: true,
          title: 'Nouvelle campagne',
          headerBackTitle: 'Retour'
        }} 
      />
    </Stack>
  );
}

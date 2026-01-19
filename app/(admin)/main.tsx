
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { IconSymbol } from '@/components/IconSymbol';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { Colors } from '@/constants/Colors';
import { authService } from '@/app/services/authService';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  menuButton: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    marginRight: 16,
  },
  menuText: {
    fontSize: 18,
    fontWeight: '600',
  },
  menuDescription: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  logoutButton: {
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  logoutButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
});

export default function AdminMainScreen() {
  const { colors } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
    console.log('🚪 User tapped logout button');
    Alert.alert(
      'Déconnexion',
      'Voulez-vous vraiment vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🚪 Logging out admin user');
              await authService.signOut();
              console.log('✅ Admin logout successful - navigating to login');
              router.replace('/(auth)/login');
            } catch (error) {
              console.error('❌ Error logging out:', error);
              Alert.alert('Erreur', 'Impossible de se déconnecter');
            }
          },
        },
      ]
    );
  };

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            Administration
          </Text>

          <GlassView
            style={[styles.menuButton, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            <Pressable
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
              onPress={() => {
                console.log('👥 User tapped Gestion des utilisateurs button');
                router.push('/(tabs)/customers');
              }}
            >
              <View style={styles.menuButtonContent}>
                <IconSymbol
                  ios_icon_name="people"
                  android_material_icon_name="group"
                  size={24}
                  color={Colors.light.primary}
                  style={styles.menuIcon}
                />
                <View>
                  <Text style={[styles.menuText, { color: colors.text }]}>
                    Gestion des clients
                  </Text>
                  <Text style={[styles.menuDescription, { color: colors.text }]}>
                    Voir et gérer les clients
                  </Text>
                </View>
              </View>
              <IconSymbol
                ios_icon_name="chevron.right"
                android_material_icon_name="arrow-forward"
                size={20}
                color={colors.text}
              />
            </Pressable>
          </GlassView>

          <GlassView
            style={[styles.menuButton, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            <Pressable
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
              onPress={() => {
                console.log('📷 User tapped Scanner QR Code button');
                router.push('/scanner');
              }}
            >
              <View style={styles.menuButtonContent}>
                <IconSymbol
                  ios_icon_name="qrcode"
                  android_material_icon_name="qr-code-scanner"
                  size={24}
                  color={Colors.light.primary}
                  style={styles.menuIcon}
                />
                <View>
                  <Text style={[styles.menuText, { color: colors.text }]}>
                    Scanner QR Code
                  </Text>
                  <Text style={[styles.menuDescription, { color: colors.text }]}>
                    Ajouter des tampons
                  </Text>
                </View>
              </View>
              <IconSymbol
                ios_icon_name="chevron.right"
                android_material_icon_name="arrow-forward"
                size={20}
                color={colors.text}
              />
            </Pressable>
          </GlassView>

          <GlassView
            style={[styles.menuButton, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            <Pressable
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
              onPress={() => {
                console.log('📢 User tapped Gestion des campagnes button');
                router.push('/(admin)/campaigns');
              }}
            >
              <View style={styles.menuButtonContent}>
                <IconSymbol
                  ios_icon_name="megaphone"
                  android_material_icon_name="campaign"
                  size={24}
                  color={Colors.light.primary}
                  style={styles.menuIcon}
                />
                <View>
                  <Text style={[styles.menuText, { color: colors.text }]}>
                    Gestion des campagnes
                  </Text>
                  <Text style={[styles.menuDescription, { color: colors.text }]}>
                    Créer et gérer les promotions
                  </Text>
                </View>
              </View>
              <IconSymbol
                ios_icon_name="chevron.right"
                android_material_icon_name="arrow-forward"
                size={20}
                color={colors.text}
              />
            </Pressable>
          </GlassView>

          <GlassView
            style={[styles.menuButton, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            <Pressable
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
              onPress={() => {
                console.log('📊 User tapped Suivre mes ventes button');
                router.push('/(admin)/sales-tracking');
              }}
            >
              <View style={styles.menuButtonContent}>
                <IconSymbol
                  ios_icon_name="chart.bar"
                  android_material_icon_name="bar-chart"
                  size={24}
                  color={Colors.light.primary}
                  style={styles.menuIcon}
                />
                <View>
                  <Text style={[styles.menuText, { color: colors.text }]}>
                    Suivre mes ventes
                  </Text>
                  <Text style={[styles.menuDescription, { color: colors.text }]}>
                    Historique des tampons
                  </Text>
                </View>
              </View>
              <IconSymbol
                ios_icon_name="chevron.right"
                android_material_icon_name="arrow-forward"
                size={20}
                color={colors.text}
              />
            </Pressable>
          </GlassView>

          {/* Logout Button */}
          <Pressable
            style={[styles.logoutButton, { backgroundColor: '#F44336' }]}
            onPress={handleLogout}
          >
            <IconSymbol
              ios_icon_name="rectangle.portrait.and.arrow.right"
              android_material_icon_name="logout"
              size={24}
              color="#fff"
            />
            <Text style={styles.logoutButtonText}>Déconnexion</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

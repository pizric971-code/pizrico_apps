
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { supabase } from '@/app/integrations/supabase/client';
import { authService } from '@/app/services/authService';
import { useAuth } from '@/contexts/AuthContext';
import { IconSymbol } from '@/components/IconSymbol';
import * as Linking from 'expo-linking';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
  Switch,
  Platform,
} from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF4D6',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#000000',
    fontWeight: '600',
    marginLeft: 4,
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#000000',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    color: '#000000',
  },
  glassCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingVertical: 4,
  },
  label: {
    fontSize: 15,
    color: '#666',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 12,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    color: '#1F2937',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  button: {
    flex: 1,
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  buttonCancel: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLabel: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
    flex: 1,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'center',
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textTransform: 'capitalize',
  },
  detailHistoriqueButton: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  detailHistoriqueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default function ProfileScreen() {
  const { customerData, loading: authLoading, refreshCustomerData, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { colors } = useTheme();

  // Charger les données du client depuis le contexte
  useEffect(() => {
    console.log('📊 Profile screen - Customer data update:', {
      hasData: !!customerData,
      email: customerData?.email,
      firstName: customerData?.first_name,
      pizzaStamps: customerData?.pizza_stamps,
      crepeStamps: customerData?.crepe_stamps,
      status: customerData?.statut,
    });

    if (customerData) {
      setFirstName(customerData.first_name || '');
      setLastName(customerData.last_name || '');
      setPhone(customerData.phone || '');
      setError(null);
    } else if (!authLoading) {
      console.log('⚠️ No customer data available after loading');
      setError('Aucune donnée trouvée. Veuillez vous reconnecter.');
    }
  }, [customerData, authLoading]);

  const loadNotificationSettings = useCallback(async () => {
    try {
      const value = await AsyncStorage.getItem('notifications_enabled');
      setNotificationsEnabled(value === 'true');
    } catch (error) {
      console.error('Error loading notification settings:', error);
    }
  }, []);

  useEffect(() => {
    loadNotificationSettings();
  }, [loadNotificationSettings]);

  const handleSaveChanges = async () => {
    console.log('💾 User tapped Enregistrer button');
    try {
      setLoading(true);
      setError(null);
      
      if (!customerData?.email) {
        Alert.alert('Erreur', 'Impossible de mettre à jour les données');
        return;
      }

      console.log('💾 Updating customer data for:', customerData.email);

      const { error: updateError } = await supabase
        .from('customers')
        .update({
          first_name: firstName,
          last_name: lastName,
          phone: phone,
        })
        .eq('email', customerData.email);

      if (updateError) {
        console.error('❌ Error updating user data:', updateError);
        throw updateError;
      }

      console.log('✅ Customer data updated successfully');
      Alert.alert('Succès', 'Informations mises à jour avec succès !');
      setEditing(false);
      
      // Rafraîchir les données du client
      await refreshCustomerData();
    } catch (error) {
      console.error('❌ Unexpected error updating user data:', error);
      Alert.alert('Erreur', 'Impossible de mettre à jour les données');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleNotifications = async (value: boolean) => {
    console.log('🔔 User toggled notifications:', value);
    try {
      await AsyncStorage.setItem('notifications_enabled', value.toString());
      setNotificationsEnabled(value);
      
      // Open system settings to allow user to enable notifications
      if (value) {
        Alert.alert(
          'Activer les notifications',
          'Pour recevoir les notifications, veuillez les activer dans les paramètres de votre appareil.',
          [
            { text: 'Annuler', style: 'cancel' },
            {
              text: 'Ouvrir les paramètres',
              onPress: () => {
                console.log('🔔 Opening system settings for notifications');
                if (Platform.OS === 'ios') {
                  Linking.openURL('app-settings:');
                } else {
                  Linking.openSettings();
                }
              },
            },
          ]
        );
      }
    } catch (error) {
      console.error('Error saving notification settings:', error);
    }
  };

  const handleLogout = async () => {
    console.log('🚪 User tapped Déconnexion button');
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            console.log('🚪 User confirmed logout, signing out...');
            try {
              await authService.signOut();
              console.log('✅ User signed out, navigating to login page');
              router.replace('/(auth)/login');
            } catch (error) {
              console.error('❌ Error during logout:', error);
              Alert.alert('Erreur', 'Impossible de se déconnecter. Veuillez réessayer.');
            }
          },
        },
      ]
    );
  };

  const handleDetailHistorique = () => {
    console.log('📜 User tapped Détail Historique button');
    router.push('/history');
  };

  const getStatusColor = (status: string | null | undefined) => {
    switch (status?.toLowerCase()) {
      case 'or':
        return '#FFD700';
      case 'argent':
        return '#C0C0C0';
      case 'bronze':
        return '#CD7F32';
      case 'normal':
        return '#60A5FA'; // Light blue for normal status
      default:
        return '#60A5FA'; // Light blue as default
    }
  };

  const getStatusLabel = (status: string | null | undefined) => {
    return status || 'Normal';
  };

  if (authLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={{ marginTop: 16, color: '#10B981' }}>Chargement...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <Pressable style={styles.backButton} onPress={() => {
          console.log('User tapped back button on profile page');
          router.back();
        }}>
          <IconSymbol ios_icon_name="arrow.left" android_material_icon_name="arrow-back" size={24} color="#000000" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        <Text style={styles.header}>Mon Profil</Text>

        {error && (
          <View style={styles.glassCard}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable
              style={[styles.button, { marginTop: 12 }]}
              onPress={refreshCustomerData}
            >
              <Text style={styles.buttonText}>Réessayer</Text>
            </Pressable>
          </View>
        )}

        {/* Statut Client */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Statut Client</Text>
          <View style={styles.glassCard}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Votre Statut Client :</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(customerData?.statut) }]}>
                <Text style={styles.statusText}>{getStatusLabel(customerData?.statut)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Informations personnelles */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informations personnelles</Text>
          <View style={styles.glassCard}>
            {!editing ? (
              <>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Nom</Text>
                  <Text style={styles.value}>{customerData?.last_name || '-'}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Prénom</Text>
                  <Text style={styles.value}>{customerData?.first_name || '-'}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Téléphone</Text>
                  <Text style={styles.value}>{customerData?.phone || '-'}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Email</Text>
                  <Text style={styles.value}>{customerData?.email || '-'}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>Date de naissance</Text>
                  <Text style={styles.value}>
                    {customerData?.date_birth
                      ? new Date(customerData.date_birth).toLocaleDateString('fr-FR')
                      : '-'}
                  </Text>
                </View>
                <Pressable
                  style={styles.button}
                  onPress={() => setEditing(true)}
                >
                  <Text style={styles.buttonText}>Modifier</Text>
                </Pressable>
                
                {/* Logout button moved here, below Modifier button */}
                <Pressable style={styles.logoutButton} onPress={handleLogout}>
                  <Text style={styles.logoutButtonText}>Déconnexion</Text>
                </Pressable>
              </>
            ) : (
              <>
                <TextInput
                  style={styles.input}
                  placeholder="Nom"
                  value={lastName}
                  onChangeText={setLastName}
                  placeholderTextColor="#9CA3AF"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Prénom"
                  value={firstName}
                  onChangeText={setFirstName}
                  placeholderTextColor="#9CA3AF"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Téléphone"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  placeholderTextColor="#9CA3AF"
                />
                <View style={styles.buttonRow}>
                  <Pressable
                    style={[styles.button, styles.buttonCancel]}
                    onPress={() => {
                      console.log('❌ User cancelled editing');
                      setEditing(false);
                      setFirstName(customerData?.first_name || '');
                      setLastName(customerData?.last_name || '');
                      setPhone(customerData?.phone || '');
                    }}
                  >
                    <Text style={styles.buttonText}>Annuler</Text>
                  </Pressable>
                  <Pressable
                    style={styles.button}
                    onPress={handleSaveChanges}
                    disabled={loading}
                  >
                    <Text style={styles.buttonText}>
                      {loading ? 'Enregistrement...' : 'Enregistrer'}
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>

        {/* Mon Historique - Changed from "Mes cartes de fidélité" */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mon Historique</Text>
          <View style={styles.glassCard}>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Total Pizza achetées</Text>
              <Text style={styles.value}>{customerData?.total_pizza_stamps || 0}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Total Crêpes achetées</Text>
              <Text style={styles.value}>{customerData?.total_crepe_stamps || 0}</Text>
            </View>
            
            {/* Détail Historique button */}
            <Pressable
              style={styles.detailHistoriqueButton}
              onPress={handleDetailHistorique}
            >
              <Text style={styles.detailHistoriqueButtonText}>Détail Historique</Text>
            </Pressable>
          </View>
        </View>

        {/* Paramètres */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paramètres</Text>
          <View style={styles.glassCard}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Mes Notifications</Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={handleToggleNotifications}
                trackColor={{ false: '#D1D5DB', true: '#10B981' }}
                thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

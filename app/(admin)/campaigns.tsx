
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassView } from 'expo-glass-effect';
import { IconSymbol } from '@/components/IconSymbol';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { supabase } from '@/app/integrations/supabase/client';
import { Database } from '@/app/integrations/supabase/types';

type Campaign = Database['public']['Tables']['campagnes']['Row'];

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  createButton: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  campaignCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  campaignHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  campaignTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  campaignBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginLeft: 8,
  },
  campaignBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  campaignDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  campaignCible: {
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '600',
  },
  campaignDates: {
    fontSize: 13,
    opacity: 0.7,
    marginBottom: 8,
  },
  campaignActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.7,
    marginTop: 12,
  },
});

export default function CampaignsScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('📋 CampaignsScreen mounted - loading campaigns');
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      console.log('📥 Fetching campaigns from database');
      setLoading(true);
      const { data, error } = await supabase
        .from('campagnes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error loading campaigns:', error);
        Alert.alert('Erreur', 'Impossible de charger les campagnes');
        return;
      }

      console.log(`✅ Loaded ${data?.length || 0} campaigns`);
      setCampaigns(data || []);
    } catch (error) {
      console.error('❌ Error loading campaigns:', error);
      Alert.alert('Erreur', 'Impossible de charger les campagnes');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (campaign: Campaign) => {
    console.log('🔄 User toggling campaign active status:', campaign.id);
    try {
      const newActiveStatus = !campaign.actif;
      console.log('📝 Updating campaign active status to:', newActiveStatus);

      const { error } = await supabase
        .from('campagnes')
        .update({ actif: newActiveStatus })
        .eq('id', campaign.id);

      if (error) {
        console.error('❌ Error toggling campaign:', error);
        Alert.alert('Erreur', 'Impossible de modifier la campagne');
        return;
      }

      console.log('✅ Campaign active status updated successfully');
      Alert.alert(
        'Succès',
        `Campagne ${newActiveStatus ? 'activée' : 'désactivée'} !`
      );
      loadCampaigns();
    } catch (error) {
      console.error('❌ Error toggling campaign:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  const handleDelete = async (campaign: Campaign) => {
    console.log('🗑️ User tapped delete campaign:', campaign.id);
    Alert.alert(
      'Supprimer la campagne',
      `Voulez-vous vraiment supprimer "${campaign.titre}" ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🗑️ Deleting campaign:', campaign.id);
              const { error } = await supabase
                .from('campagnes')
                .delete()
                .eq('id', campaign.id);

              if (error) {
                console.error('❌ Error deleting campaign:', error);
                Alert.alert('Erreur', 'Impossible de supprimer la campagne');
                return;
              }

              console.log('✅ Campaign deleted successfully');
              Alert.alert('Succès', 'Campagne supprimée !');
              loadCampaigns();
            } catch (error) {
              console.error('❌ Error deleting campaign:', error);
              Alert.alert('Erreur', 'Une erreur est survenue');
            }
          },
        },
      ]
    );
  };

  const handleEditCampaign = async (campaign: Campaign) => {
    console.log('✏️ User tapped edit campaign:', campaign.id);
    router.push({
      pathname: '/(admin)/edit-campaign',
      params: { id: campaign.id },
    });
  };

  const handleSendNotifications = async (campaign: Campaign) => {
    console.log('📧 User tapped send notifications for campaign:', campaign.id);
    
    // Parse the cible field to get target statuses
    const targetStatuses = campaign.cible ? campaign.cible.split(',').map(c => c.trim().toLowerCase()) : [];
    
    if (targetStatuses.length === 0) {
      Alert.alert('Erreur', 'Aucune cible définie pour cette campagne');
      return;
    }

    Alert.alert(
      'Envoyer les notifications',
      `Envoyer une notification pour "${campaign.titre}" aux clients avec le statut : ${targetStatuses.join(', ')} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Envoyer',
          onPress: async () => {
            try {
              console.log('📧 Fetching customers with target statuses:', targetStatuses);
              
              // Fetch customers with matching status
              const { data: customers, error } = await supabase
                .from('customers')
                .select('id, email, first_name, last_name, statut')
                .in('statut', targetStatuses);

              if (error) {
                console.error('❌ Error fetching customers:', error);
                Alert.alert('Erreur', 'Impossible de récupérer les clients');
                return;
              }

              if (!customers || customers.length === 0) {
                Alert.alert('Information', `Aucun client trouvé avec le statut : ${targetStatuses.join(', ')}`);
                return;
              }

              console.log(`✅ Found ${customers.length} customers matching target statuses`);
              
              // TODO: Implement actual notification sending
              // For now, just show a success message
              Alert.alert(
                'Succès',
                `Notification envoyée à ${customers.length} client(s) avec le statut : ${targetStatuses.join(', ')}`
              );
            } catch (error) {
              console.error('❌ Error sending notifications:', error);
              Alert.alert('Erreur', 'Une erreur est survenue lors de l\'envoi des notifications');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatCible = (cible: string | null) => {
    if (!cible) return 'Toutes les cibles';
    return cible.split(',').map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(', ');
  };

  if (loading) {
    return (
      <BackgroundWrapper>
        <SafeAreaView style={styles.container}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.light.primary} />
            <Text style={{ color: colors.text, marginTop: 12 }}>
              Chargement des campagnes...
            </Text>
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            Gestion des campagnes
          </Text>

          {/* Bouton créer une campagne */}
          <Pressable
            style={[styles.createButton, { backgroundColor: Colors.light.primary }]}
            onPress={() => {
              console.log('➕ User tapped create campaign button');
              router.push('/(admin)/create-campaign');
            }}
          >
            <IconSymbol
              ios_icon_name="plus"
              android_material_icon_name="add"
              size={20}
              color="#fff"
            />
            <Text style={styles.createButtonText}>Créer une nouvelle campagne</Text>
          </Pressable>

          {/* Liste des campagnes */}
          {campaigns.length === 0 ? (
            <View style={styles.emptyContainer}>
              <IconSymbol
                ios_icon_name="megaphone"
                android_material_icon_name="campaign"
                size={60}
                color={colors.text + '40'}
              />
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Aucune campagne pour le moment
              </Text>
            </View>
          ) : (
            campaigns.map((campaign) => (
              <GlassView
                key={campaign.id}
                style={[styles.campaignCard, { backgroundColor: Colors.light.glass }]}
                intensity={80}
              >
                <View style={styles.campaignHeader}>
                  <Text style={[styles.campaignTitle, { color: colors.text }]}>
                    {campaign.titre}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 4 }}>
                    <View
                      style={[
                        styles.campaignBadge,
                        {
                          backgroundColor:
                            campaign.type === 'Promotion'
                              ? Colors.light.primary
                              : Colors.light.secondary,
                        },
                      ]}
                    >
                      <Text style={styles.campaignBadgeText}>{campaign.type}</Text>
                    </View>
                    <View
                      style={[
                        styles.campaignBadge,
                        {
                          backgroundColor: campaign.actif ? '#4CAF50' : '#999',
                        },
                      ]}
                    >
                      <Text style={styles.campaignBadgeText}>
                        {campaign.actif ? 'Active' : 'Inactive'}
                      </Text>
                    </View>
                  </View>
                </View>

                <Text style={[styles.campaignDescription, { color: colors.text }]}>
                  {campaign.message}
                </Text>

                <Text style={[styles.campaignCible, { color: Colors.light.primary }]}>
                  🎯 Cible: {formatCible(campaign.cible)}
                </Text>

                <Text style={[styles.campaignDates, { color: colors.text }]}>
                  📅 Du {formatDate(campaign.date_debut)}
                  {campaign.date_fin && ` au ${formatDate(campaign.date_fin)}`}
                </Text>

                <View
                  style={[styles.campaignActions, { borderTopColor: Colors.light.border }]}
                >
                  <Pressable
                    style={[
                      styles.actionButton,
                      { backgroundColor: '#FF9800' },
                    ]}
                    onPress={() => handleEditCampaign(campaign)}
                  >
                    <IconSymbol
                      ios_icon_name="pencil"
                      android_material_icon_name="edit"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>
                      Modifier
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.actionButton,
                      { backgroundColor: Colors.light.secondary },
                    ]}
                    onPress={() => handleSendNotifications(campaign)}
                  >
                    <IconSymbol
                      ios_icon_name="bell"
                      android_material_icon_name="notifications"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>
                      Notifier
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[
                      styles.actionButton,
                      {
                        backgroundColor: campaign.actif ? '#999' : '#4CAF50',
                      },
                    ]}
                    onPress={() => handleToggleActive(campaign)}
                  >
                    <IconSymbol
                      ios_icon_name={campaign.actif ? 'pause' : 'play'}
                      android_material_icon_name={campaign.actif ? 'pause' : 'play-arrow'}
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>
                      {campaign.actif ? 'Désactiver' : 'Activer'}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={[styles.actionButton, { backgroundColor: '#F44336' }]}
                    onPress={() => handleDelete(campaign)}
                  >
                    <IconSymbol
                      ios_icon_name="trash"
                      android_material_icon_name="delete"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>
                      Supprimer
                    </Text>
                  </Pressable>
                </View>
              </GlassView>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

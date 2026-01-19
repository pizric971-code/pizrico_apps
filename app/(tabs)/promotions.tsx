
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { IconSymbol } from '@/components/IconSymbol';
import { useRouter } from 'expo-router';
import { supabase } from '@/app/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

type Campaign = {
  id: string;
  type: string;
  title: string;
  description: string;
  discount_percentage?: number;
  date_debut: string;
  date_fin: string | null;
  actif: boolean;
  cible: string | null;
};

export default function PromotionsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { customerData } = useAuth();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCampaigns();
  }, [customerData]);

  const loadCampaigns = async () => {
    try {
      console.log('📢 Loading campaigns for customer status:', customerData?.statut);
      
      const today = new Date().toISOString().split('T')[0];
      const customerStatus = customerData?.statut?.toLowerCase() || 'normal';
      
      console.log('🔍 Customer status (lowercase):', customerStatus);
      console.log('📅 Today:', today);

      // Fetch active campaigns - include those with null date_fin (unlimited)
      const { data, error } = await supabase
        .from('campagnes')
        .select('*')
        .eq('actif', true)
        .or(`date_fin.gte.${today},date_fin.is.null`)
        .order('date_debut', { ascending: false });

      if (error) {
        console.error('❌ Error loading campaigns:', error);
        throw error;
      }

      console.log('📊 Total active campaigns fetched:', data?.length || 0);
      
      if (data && data.length > 0) {
        data.forEach((campaign, index) => {
          console.log(`Campaign ${index + 1}:`, {
            type: campaign.type,
            title: campaign.title,
            description: campaign.description,
            actif: campaign.actif,
            cible: campaign.cible,
            cibleType: typeof campaign.cible,
            date_fin: campaign.date_fin
          });
        });
      }

      // Filter campaigns based on customer status and cible field
      const filteredCampaigns = (data || []).filter(campaign => {
        // If no cible is specified or is null, show to everyone
        if (!campaign.cible || campaign.cible === null || campaign.cible.trim() === '') {
          console.log(`✅ Campaign "${campaign.title}" - No cible specified, showing to all`);
          return true;
        }

        // Check if customer status is included in the cible field (case-insensitive)
        const cibleLower = campaign.cible.toLowerCase();
        const isTargeted = cibleLower.includes(customerStatus);
        
        console.log(`🎯 Campaign "${campaign.title}":`, {
          cible: campaign.cible,
          cibleLower: cibleLower,
          customerStatus: customerStatus,
          isTargeted: isTargeted
        });
        
        return isTargeted;
      });

      console.log('✅ Filtered campaigns for customer:', filteredCampaigns.length);
      
      if (filteredCampaigns.length > 0) {
        filteredCampaigns.forEach((campaign, index) => {
          console.log(`Showing campaign ${index + 1}: ${campaign.title} (cible: ${campaign.cible})`);
        });
      } else {
        console.log('⚠️ No campaigns match the customer status:', customerStatus);
      }

      setCampaigns(filteredCampaigns);
    } catch (error) {
      console.error('❌ Error loading campaigns:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status: string | null | undefined): string => {
    if (!status) return 'Normal';
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case 'bronze': return 'Bronze';
      case 'argent': return 'Argent';
      case 'or': return 'Or';
      default: return 'Normal';
    }
  };

  const getStatusColor = (status: string | null | undefined): string => {
    if (!status) return '#3B82F6'; // Blue for normal
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case 'bronze': return '#CD7F32'; // Bronze color
      case 'argent': return '#C0C0C0'; // Silver color
      case 'or': return '#FFD700'; // Gold color
      default: return '#3B82F6'; // Blue for normal
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Back Button - Smaller size */}
        <Pressable style={styles.backButton} onPress={() => {
          console.log('User tapped back button on promotions page');
          router.back();
        }}>
          <IconSymbol ios_icon_name="arrow.left" android_material_icon_name="arrow-back" size={20} color="#000000" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        {/* Section Title - Centered */}
        <Text style={styles.sectionTitle}>
          Promotions en cours
        </Text>

        {/* Customer Status Display with dynamic color */}
        <View style={styles.statusCard}>
          <Text style={styles.statusText}>
            Votre Statut Client est : <Text style={[styles.statusValue, { color: getStatusColor(customerData?.statut) }]}>{getStatusLabel(customerData?.statut)}</Text>
          </Text>
        </View>

        {/* Campaigns List */}
        {loading ? (
          <ActivityIndicator size="large" color="#10B981" style={styles.loader} />
        ) : campaigns.length === 0 ? (
          <View style={styles.emptyState}>
            <IconSymbol ios_icon_name="tag" android_material_icon_name="local-offer" size={48} color="#8B7355" />
            <Text style={styles.emptyText}>
              Aucune promotion disponible pour le moment
            </Text>
            <Text style={styles.emptySubtext}>
              Les promotions apparaîtront ici en fonction de votre statut
            </Text>
          </View>
        ) : (
          <View style={styles.campaignsList}>
            {campaigns.map((campaign) => (
              <View key={campaign.id} style={styles.campaignCard}>
                {/* Type Badge */}
                <View style={styles.typeBadge}>
                  <Text style={styles.typeBadgeText}>
                    {campaign.type || 'Promotion'}
                  </Text>
                </View>

                <View style={styles.campaignHeader}>
                  <Text style={styles.campaignTitle}>
                    {campaign.title || 'Sans titre'}
                  </Text>
                  {campaign.discount_percentage && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountBadgeText}>
                        -{campaign.discount_percentage}%
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={styles.campaignDescription}>
                  {campaign.description || 'Aucune description disponible'}
                </Text>
                <View style={styles.campaignFooter}>
                  <IconSymbol ios_icon_name="calendar" android_material_icon_name="calendar-today" size={16} color="#8B7355" />
                  <Text style={styles.campaignDate}>
                    {campaign.date_fin 
                      ? `Jusqu'au ${new Date(campaign.date_fin).toLocaleDateString('fr-FR')}`
                      : 'Valable de façon illimitée'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF4D6',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 4,
  },
  backButtonText: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '600',
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#000000',
    textAlign: 'center',
  },
  statusCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  statusValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  loader: {
    marginTop: 40,
  },
  emptyState: {
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#1F2937',
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    color: '#6B7280',
  },
  campaignsList: {
    gap: 16,
  },
  campaignCard: {
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    position: 'relative',
  },
  typeBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  typeBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  campaignHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  campaignTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    color: '#000000',
    paddingRight: 60,
  },
  discountBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  discountBadgeText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: 'bold',
  },
  campaignDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
    color: '#6B7280',
  },
  campaignFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  campaignDate: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '600',
  },
});


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { IconSymbol } from '@/components/IconSymbol';
import { useRouter } from 'expo-router';
import { supabase } from '@/app/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Stack } from 'expo-router';

type HistoryEntry = {
  id: string;
  customer_id: string;
  customer_email: string;
  card_type: 'pizza' | 'crepe';
  stamp_count: number;
  created_at: string;
};

type FilterType = 'all' | 'pizza' | 'crepe';
type DateFilterType = 'all' | 'today' | 'week' | 'month';

export default function HistoryScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { customerData } = useAuth();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [cardTypeFilter, setCardTypeFilter] = useState<FilterType>('all');
  const [dateFilter, setDateFilter] = useState<DateFilterType>('all');

  useEffect(() => {
    loadHistory();
  }, [customerData]);

  useEffect(() => {
    applyFilters();
  }, [history, cardTypeFilter, dateFilter]);

  const loadHistory = async () => {
    try {
      console.log('📜 Loading history for customer:', customerData?.email);
      
      if (!customerData?.id) {
        console.log('⚠️ No customer ID available');
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('historique')
        .select('*')
        .eq('customer_id', customerData.id)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error loading history:', error);
        throw error;
      }

      console.log('✅ History loaded:', data?.length || 0, 'entries');
      setHistory(data || []);
    } catch (error) {
      console.error('❌ Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...history];

    // Apply card type filter
    if (cardTypeFilter !== 'all') {
      filtered = filtered.filter(entry => entry.card_type === cardTypeFilter);
    }

    // Apply date filter
    if (dateFilter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      filtered = filtered.filter(entry => {
        const entryDate = new Date(entry.created_at);
        
        switch (dateFilter) {
          case 'today':
            return entryDate >= today;
          case 'week':
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            return entryDate >= weekAgo;
          case 'month':
            const monthAgo = new Date(today);
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            return entryDate >= monthAgo;
          default:
            return true;
        }
      });
    }

    console.log('🔍 Filtered history:', filtered.length, 'entries');
    setFilteredHistory(filtered);
  };

  const getCardTypeColor = (cardType: 'pizza' | 'crepe') => {
    return cardType === 'pizza' ? '#FF6B35' : '#FF8C69';
  };

  const getCardTypeLabel = (cardType: 'pizza' | 'crepe') => {
    return cardType === 'pizza' ? 'Pizza' : 'Crêpe';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: 'Historique des Tampons',
          headerBackTitle: 'Retour',
          headerStyle: {
            backgroundColor: '#FFF4D6',
          },
          headerTintColor: '#000000',
        }}
      />
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={[
            styles.contentContainer,
            Platform.OS !== 'ios' && styles.contentContainerWithTabBar
          ]}
        >
          {/* Filters Section */}
          <View style={styles.filtersSection}>
            <Text style={styles.filterTitle}>Type de carte</Text>
            <View style={styles.filterRow}>
              <Pressable
                style={[
                  styles.filterButton,
                  cardTypeFilter === 'all' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected filter: all');
                  setCardTypeFilter('all');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  cardTypeFilter === 'all' && styles.filterButtonTextActive
                ]}>
                  Tous
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  cardTypeFilter === 'pizza' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected filter: pizza');
                  setCardTypeFilter('pizza');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  cardTypeFilter === 'pizza' && styles.filterButtonTextActive
                ]}>
                  Pizza
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  cardTypeFilter === 'crepe' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected filter: crepe');
                  setCardTypeFilter('crepe');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  cardTypeFilter === 'crepe' && styles.filterButtonTextActive
                ]}>
                  Crêpe
                </Text>
              </Pressable>
            </View>

            <Text style={[styles.filterTitle, { marginTop: 16 }]}>Période</Text>
            <View style={styles.filterRow}>
              <Pressable
                style={[
                  styles.filterButton,
                  dateFilter === 'all' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected date filter: all');
                  setDateFilter('all');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  dateFilter === 'all' && styles.filterButtonTextActive
                ]}>
                  Tout
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  dateFilter === 'today' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected date filter: today');
                  setDateFilter('today');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  dateFilter === 'today' && styles.filterButtonTextActive
                ]}>
                  Aujourd&apos;hui
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  dateFilter === 'week' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected date filter: week');
                  setDateFilter('week');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  dateFilter === 'week' && styles.filterButtonTextActive
                ]}>
                  7 jours
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  dateFilter === 'month' && styles.filterButtonActive
                ]}
                onPress={() => {
                  console.log('User selected date filter: month');
                  setDateFilter('month');
                }}
              >
                <Text style={[
                  styles.filterButtonText,
                  dateFilter === 'month' && styles.filterButtonTextActive
                ]}>
                  30 jours
                </Text>
              </Pressable>
            </View>
          </View>

          {/* History List */}
          {loading ? (
            <ActivityIndicator size="large" color="#10B981" style={styles.loader} />
          ) : filteredHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <IconSymbol ios_icon_name="clock" android_material_icon_name="history" size={48} color="#8B7355" />
              <Text style={styles.emptyText}>
                Aucun historique disponible
              </Text>
              <Text style={styles.emptySubtext}>
                Vos tampons apparaîtront ici après chaque achat
              </Text>
            </View>
          ) : (
            <View style={styles.historyList}>
              <Text style={styles.resultCount}>
                {filteredHistory.length} tampon{filteredHistory.length > 1 ? 's' : ''}
              </Text>
              {filteredHistory.map((entry) => (
                <View key={entry.id} style={styles.historyCard}>
                  <View style={styles.historyCardHeader}>
                    <View style={[
                      styles.cardTypeBadge,
                      { backgroundColor: getCardTypeColor(entry.card_type) }
                    ]}>
                      <Text style={styles.cardTypeBadgeText}>
                        {getCardTypeLabel(entry.card_type)}
                      </Text>
                    </View>
                    <View style={styles.stampCountBadge}>
                      <IconSymbol
                        ios_icon_name="star.fill"
                        android_material_icon_name="star"
                        size={16}
                        color="#FFD700"
                      />
                      <Text style={styles.stampCountText}>
                        +{entry.stamp_count}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.historyCardFooter}>
                    <IconSymbol
                      ios_icon_name="calendar"
                      android_material_icon_name="calendar-today"
                      size={16}
                      color="#6B7280"
                    />
                    <Text style={styles.historyDate}>
                      {formatDate(entry.created_at)}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </>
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
  },
  contentContainerWithTabBar: {
    paddingBottom: 100,
  },
  filtersSection: {
    marginBottom: 24,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#000000',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  filterButtonActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  filterButtonTextActive: {
    color: '#FFFFFF',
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
  historyList: {
    gap: 12,
  },
  resultCount: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    fontWeight: '600',
  },
  historyCard: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  historyCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTypeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  cardTypeBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  stampCountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF4D6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  stampCountText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
  },
  historyCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  historyDate: {
    fontSize: 12,
    color: '#6B7280',
  },
});

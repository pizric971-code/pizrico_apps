
import { useTheme } from '@react-navigation/native';
import { supabase } from '@/app/integrations/supabase/client';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { GlassView } from 'expo-glass-effect';
import React, { useState, useEffect } from 'react';
import { IconSymbol } from '@/components/IconSymbol';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/Colors';
import DateTimePicker from '@react-native-community/datetimepicker';

type HistoryEntry = {
  id: string;
  customer_id: string;
  customer_email: string;
  card_type: 'pizza' | 'crepe';
  stamp_count: number;
  created_at: string;
  customer_first_name?: string;
  customer_last_name?: string;
  customer_statut?: string;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  filterButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 2,
  },
  filterButtonActive: {
    backgroundColor: Colors.light.primary,
    borderColor: Colors.light.primary,
  },
  filterButtonInactive: {
    backgroundColor: 'transparent',
    borderColor: '#E0E0E0',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  filterButtonTextInactive: {
    color: '#666',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  datePickerText: {
    fontSize: 16,
  },
  statsCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.7,
  },
  historyCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  customerName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardTypeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  cardTypeBadgePizza: {
    backgroundColor: '#FFE5E5',
  },
  cardTypeBadgeCrepe: {
    backgroundColor: '#FFF4E5',
  },
  cardTypeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardTypeTextPizza: {
    color: '#D32F2F',
  },
  cardTypeTextCrepe: {
    color: '#F57C00',
  },
  historyDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  detailText: {
    fontSize: 14,
    opacity: 0.7,
  },
  emptyState: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 12,
    opacity: 0.7,
  },
  loader: {
    marginTop: 40,
  },
});

export default function SalesTrackingScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<HistoryEntry[]>([]);
  
  // Filters
  const [cardTypeFilter, setCardTypeFilter] = useState<'all' | 'pizza' | 'crepe'>('all');
  const [statutFilter, setStatutFilter] = useState<'all' | 'normal' | 'bronze' | 'argent' | 'or'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [history, cardTypeFilter, statutFilter, searchQuery, startDate, endDate]);

  const loadHistory = async () => {
    try {
      console.log('📊 Loading sales history...');
      setLoading(true);

      // Fetch history with customer data
      const { data, error } = await supabase
        .from('historique')
        .select(`
          *,
          customers:customer_id (
            first_name,
            last_name,
            statut
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error loading history:', error);
        throw error;
      }

      console.log('✅ History loaded:', data?.length || 0, 'entries');

      // Transform data to include customer info
      const transformedData = (data || []).map(entry => ({
        ...entry,
        customer_first_name: entry.customers?.first_name,
        customer_last_name: entry.customers?.last_name,
        customer_statut: entry.customers?.statut,
      }));

      setHistory(transformedData);
    } catch (error) {
      console.error('❌ Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...history];

    // Filter by card type
    if (cardTypeFilter !== 'all') {
      filtered = filtered.filter(entry => entry.card_type === cardTypeFilter);
    }

    // Filter by customer status
    if (statutFilter !== 'all') {
      filtered = filtered.filter(entry => 
        entry.customer_statut?.toLowerCase() === statutFilter
      );
    }

    // Filter by search query (name or email)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(entry => 
        entry.customer_first_name?.toLowerCase().includes(query) ||
        entry.customer_last_name?.toLowerCase().includes(query) ||
        entry.customer_email?.toLowerCase().includes(query)
      );
    }

    // Filter by date range
    if (startDate) {
      filtered = filtered.filter(entry => 
        new Date(entry.created_at) >= startDate
      );
    }
    if (endDate) {
      const endOfDay = new Date(endDate);
      endOfDay.setHours(23, 59, 59, 999);
      filtered = filtered.filter(entry => 
        new Date(entry.created_at) <= endOfDay
      );
    }

    console.log('🔍 Filtered history:', filtered.length, 'entries');
    setFilteredHistory(filtered);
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

  const formatDateShort = (date: Date | null) => {
    if (!date) return 'Sélectionner';
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const getStatutLabel = (statut: string | undefined) => {
    if (!statut) return 'Normal';
    return statut.charAt(0).toUpperCase() + statut.slice(1).toLowerCase();
  };

  // Calculate stats
  const totalStamps = filteredHistory.length;
  const pizzaStamps = filteredHistory.filter(e => e.card_type === 'pizza').length;
  const crepeStamps = filteredHistory.filter(e => e.card_type === 'crepe').length;

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Back Button */}
          <Pressable 
            style={styles.backButton} 
            onPress={() => {
              console.log('User tapped back button on sales tracking page');
              router.back();
            }}
          >
            <IconSymbol
              ios_icon_name="arrow.left"
              android_material_icon_name="arrow-back"
              size={24}
              color={colors.text}
            />
            <Text style={[styles.backButtonText, { color: colors.text }]}>
              Retour
            </Text>
          </Pressable>

          <Text style={[styles.title, { color: colors.text }]}>
            Suivi des Ventes
          </Text>

          {/* Stats Card */}
          <GlassView
            style={[styles.statsCard, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {totalStamps}
                </Text>
                <Text style={[styles.statLabel, { color: colors.text }]}>
                  Total
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: '#D32F2F' }]}>
                  {pizzaStamps}
                </Text>
                <Text style={[styles.statLabel, { color: colors.text }]}>
                  Pizza
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: '#F57C00' }]}>
                  {crepeStamps}
                </Text>
                <Text style={[styles.statLabel, { color: colors.text }]}>
                  Crêpe
                </Text>
              </View>
            </View>
          </GlassView>

          {/* Filters */}
          <GlassView
            style={[styles.filterSection, { backgroundColor: Colors.light.glass, padding: 16, borderRadius: 16 }]}
            intensity={80}
          >
            <Text style={[styles.filterTitle, { color: colors.text }]}>
              Filtres
            </Text>

            {/* Search by name/email */}
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Rechercher par nom ou email..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            {/* Date filters */}
            <Pressable
              style={styles.datePickerButton}
              onPress={() => setShowStartDatePicker(true)}
            >
              <Text style={[styles.datePickerText, { color: colors.text }]}>
                Date début: {formatDateShort(startDate)}
              </Text>
              <IconSymbol
                ios_icon_name="calendar"
                android_material_icon_name="calendar-today"
                size={20}
                color={colors.text}
              />
            </Pressable>

            {showStartDatePicker && (
              <DateTimePicker
                value={startDate || new Date()}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowStartDatePicker(false);
                  if (selectedDate) {
                    setStartDate(selectedDate);
                  }
                }}
              />
            )}

            <Pressable
              style={styles.datePickerButton}
              onPress={() => setShowEndDatePicker(true)}
            >
              <Text style={[styles.datePickerText, { color: colors.text }]}>
                Date fin: {formatDateShort(endDate)}
              </Text>
              <IconSymbol
                ios_icon_name="calendar"
                android_material_icon_name="calendar-today"
                size={20}
                color={colors.text}
              />
            </Pressable>

            {showEndDatePicker && (
              <DateTimePicker
                value={endDate || new Date()}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowEndDatePicker(false);
                  if (selectedDate) {
                    setEndDate(selectedDate);
                  }
                }}
              />
            )}

            {/* Clear dates button */}
            {(startDate || endDate) && (
              <Pressable
                style={[styles.filterButton, styles.filterButtonActive, { marginBottom: 12 }]}
                onPress={() => {
                  setStartDate(null);
                  setEndDate(null);
                }}
              >
                <Text style={[styles.filterButtonText, styles.filterButtonTextActive]}>
                  Effacer les dates
                </Text>
              </Pressable>
            )}

            {/* Card type filter */}
            <Text style={[styles.filterTitle, { color: colors.text, fontSize: 14 }]}>
              Type de carte
            </Text>
            <View style={styles.filterRow}>
              <Pressable
                style={[
                  styles.filterButton,
                  cardTypeFilter === 'all' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setCardTypeFilter('all')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    cardTypeFilter === 'all' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Tous
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  cardTypeFilter === 'pizza' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setCardTypeFilter('pizza')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    cardTypeFilter === 'pizza' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Pizza
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  cardTypeFilter === 'crepe' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setCardTypeFilter('crepe')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    cardTypeFilter === 'crepe' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Crêpe
                </Text>
              </Pressable>
            </View>

            {/* Status filter - Fixed to show Normal, Bronze, Argent, Or */}
            <Text style={[styles.filterTitle, { color: colors.text, fontSize: 14, marginTop: 12 }]}>
              Statut client
            </Text>
            <View style={styles.filterRow}>
              <Pressable
                style={[
                  styles.filterButton,
                  statutFilter === 'all' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setStatutFilter('all')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    statutFilter === 'all' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Tous
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  statutFilter === 'normal' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setStatutFilter('normal')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    statutFilter === 'normal' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Normal
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  statutFilter === 'bronze' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setStatutFilter('bronze')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    statutFilter === 'bronze' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Bronze
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  statutFilter === 'argent' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setStatutFilter('argent')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    statutFilter === 'argent' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Argent
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.filterButton,
                  statutFilter === 'or' ? styles.filterButtonActive : styles.filterButtonInactive,
                ]}
                onPress={() => setStatutFilter('or')}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    statutFilter === 'or' ? styles.filterButtonTextActive : styles.filterButtonTextInactive,
                  ]}
                >
                  Or
                </Text>
              </Pressable>
            </View>
          </GlassView>

          {/* History List */}
          {loading ? (
            <ActivityIndicator size="large" color={Colors.light.primary} style={styles.loader} />
          ) : filteredHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <IconSymbol
                ios_icon_name="tray"
                android_material_icon_name="inbox"
                size={48}
                color={colors.text}
              />
              <Text style={[styles.emptyText, { color: colors.text }]}>
                Aucun tampon trouvé avec ces filtres
              </Text>
            </View>
          ) : (
            filteredHistory.map((entry) => (
              <GlassView
                key={entry.id}
                style={[styles.historyCard, { backgroundColor: Colors.light.glass }]}
                intensity={80}
              >
                <View style={styles.historyHeader}>
                  <Text style={[styles.customerName, { color: colors.text }]}>
                    {entry.customer_first_name} {entry.customer_last_name}
                  </Text>
                  <View
                    style={[
                      styles.cardTypeBadge,
                      entry.card_type === 'pizza' ? styles.cardTypeBadgePizza : styles.cardTypeBadgeCrepe,
                    ]}
                  >
                    <Text
                      style={[
                        styles.cardTypeText,
                        entry.card_type === 'pizza' ? styles.cardTypeTextPizza : styles.cardTypeTextCrepe,
                      ]}
                    >
                      {entry.card_type === 'pizza' ? 'Pizza' : 'Crêpe'}
                    </Text>
                  </View>
                </View>
                <View style={styles.historyDetails}>
                  <Text style={[styles.detailText, { color: colors.text }]}>
                    {entry.customer_email}
                  </Text>
                  <Text style={[styles.detailText, { color: colors.text }]}>
                    {getStatutLabel(entry.customer_statut)}
                  </Text>
                </View>
                <View style={styles.historyDetails}>
                  <Text style={[styles.detailText, { color: colors.text }]}>
                    {formatDate(entry.created_at)}
                  </Text>
                  <Text style={[styles.detailText, { color: colors.text }]}>
                    +{entry.stamp_count} tampon
                  </Text>
                </View>
              </GlassView>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

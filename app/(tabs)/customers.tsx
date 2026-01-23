
import { useTheme } from '@react-navigation/native';
import { customerService } from '@/app/services/customerService';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { IconSymbol } from '@/components/IconSymbol';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Database } from '@/app/integrations/supabase/types';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { Colors } from '@/constants/Colors';
import { supabase } from '@/app/integrations/supabase/client';

type Customer = Database['public']['Tables']['customers']['Row'];

type SortField = 'first_name' | 'last_name' | 'pizza_stamps' | 'crepe_stamps' | 'total_pizza_stamps' | 'total_crepe_stamps' | 'statut';
type SortDirection = 'asc' | 'desc';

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
  searchContainer: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  sortContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  sortButton: {
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortButtonActive: {
    backgroundColor: Colors.light.primary,
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  customerCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  customerName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  customerEmail: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 8,
  },
  customerInfo: {
    fontSize: 14,
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginLeft: 8,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  stampsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  stampItem: {
    alignItems: 'center',
  },
  stampLabel: {
    fontSize: 11,
    opacity: 0.7,
    marginBottom: 4,
  },
  stampValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  statusOption: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
  },
  statusOptionSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary + '20',
  },
  statusOptionText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default function CustomersScreen() {
  const { colors } = useTheme();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortField, setSortField] = useState<SortField>('first_name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('normal');

  useEffect(() => {
    console.log('📋 CustomersScreen mounted - loading customers');
    loadCustomers();
  }, []);

  useEffect(() => {
    console.log('🔍 Filtering and sorting customers - query:', searchQuery, 'status:', statusFilter, 'sort:', sortField, sortDirection);
    let filtered = [...customers];

    // Filtrer par nom et prénom
    if (searchQuery) {
      filtered = filtered.filter(
        (customer) =>
          customer.first_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          customer.last_name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filtrer par statut
    if (statusFilter) {
      filtered = filtered.filter((customer) => customer.statut === statusFilter);
    }

    // Trier
    filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      // Pour les champs texte
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue?.toLowerCase() || '';
        bValue = bValue?.toLowerCase() || '';
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredCustomers(filtered);
  }, [searchQuery, statusFilter, customers, sortField, sortDirection]);

  const loadCustomers = async () => {
    try {
      console.log('📥 Fetching customers from database');
      setLoading(true);
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('❌ Error loading customers:', error);
        Alert.alert('Erreur', 'Impossible de charger les clients');
        return;
      }

      console.log(`✅ Loaded ${data?.length || 0} customers`);
      setCustomers(data || []);
      setFilteredCustomers(data || []);
    } catch (error) {
      console.error('❌ Error loading customers:', error);
      Alert.alert('Erreur', 'Impossible de charger les clients');
    } finally {
      setLoading(false);
    }
  };

  const handleAddPizzaStamp = async (customer: Customer) => {
    console.log('➕ User tapped add pizza stamp for customer:', customer.id);
    try {
      const currentStamps = customer.pizza_stamps;
      const currentTotalStamps = customer.total_pizza_stamps || 0;
      const newStamps = currentStamps + 1;
      const newTotalStamps = currentTotalStamps + 1;
      
      // Check if reward is earned (10 stamps)
      const isReward = newStamps >= 10;
      const finalStamps = isReward ? 0 : newStamps;

      console.log('📊 Adding pizza stamp - current:', currentStamps, '→ new:', finalStamps, 'total:', newTotalStamps);

      // Update customer stamps
      const { error: updateError } = await supabase
        .from('customers')
        .update({
          pizza_stamps: finalStamps,
          total_pizza_stamps: newTotalStamps,
        })
        .eq('id', customer.id);

      if (updateError) {
        console.error('❌ Error adding pizza stamp:', updateError);
        Alert.alert('Erreur', 'Impossible d\'ajouter le tampon');
        return;
      }

      // Record in historique table (as if QR code was scanned)
      console.log('📝 Recording stamp addition in historique table');
      const { error: historyError } = await supabase
        .from('historique')
        .insert({
          customer_id: customer.id,
          customer_email: customer.email,
          card_type: 'pizza',
          stamp_count: 1,
        });

      if (historyError) {
        console.error('❌ Error recording in historique:', historyError);
        // Don't show error to user, stamp was already added
      } else {
        console.log('✅ Stamp addition recorded in historique');
      }

      console.log('✅ Pizza stamp added successfully');
      if (isReward) {
        Alert.alert('🎉 Récompense !', `${customer.first_name} a gagné une pizza gratuite !`);
      } else {
        Alert.alert('✅ Succès', `Tampon pizza ajouté ! (${finalStamps}/10)`);
      }
      loadCustomers();
    } catch (error) {
      console.error('❌ Error adding pizza stamp:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  const handleAddCrepeStamp = async (customer: Customer) => {
    console.log('➕ User tapped add crepe stamp for customer:', customer.id);
    try {
      const currentStamps = customer.crepe_stamps;
      const currentTotalStamps = customer.total_crepe_stamps || 0;
      const newStamps = currentStamps + 1;
      const newTotalStamps = currentTotalStamps + 1;
      
      // Check if reward is earned (10 stamps)
      const isReward = newStamps >= 10;
      const finalStamps = isReward ? 0 : newStamps;

      console.log('📊 Adding crepe stamp - current:', currentStamps, '→ new:', finalStamps, 'total:', newTotalStamps);

      // Update customer stamps
      const { error: updateError } = await supabase
        .from('customers')
        .update({
          crepe_stamps: finalStamps,
          total_crepe_stamps: newTotalStamps,
        })
        .eq('id', customer.id);

      if (updateError) {
        console.error('❌ Error adding crepe stamp:', updateError);
        Alert.alert('Erreur', 'Impossible d\'ajouter le tampon');
        return;
      }

      // Record in historique table (as if QR code was scanned)
      console.log('📝 Recording stamp addition in historique table');
      const { error: historyError } = await supabase
        .from('historique')
        .insert({
          customer_id: customer.id,
          customer_email: customer.email,
          card_type: 'crepe',
          stamp_count: 1,
        });

      if (historyError) {
        console.error('❌ Error recording in historique:', historyError);
        // Don't show error to user, stamp was already added
      } else {
        console.log('✅ Stamp addition recorded in historique');
      }

      console.log('✅ Crepe stamp added successfully');
      if (isReward) {
        Alert.alert('🎉 Récompense !', `${customer.first_name} a gagné une crêpe gratuite !`);
      } else {
        Alert.alert('✅ Succès', `Tampon crêpe ajouté ! (${finalStamps}/10)`);
      }
      loadCustomers();
    } catch (error) {
      console.error('❌ Error adding crepe stamp:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  const handleResetPizzaStamps = async (customerId: string, customerName: string) => {
    console.log('🔄 User tapped reset pizza stamps for customer:', customerId);
    Alert.alert(
      'Réinitialiser les tampons Pizza',
      `Voulez-vous vraiment réinitialiser les tampons pizza de ${customerName} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🔄 Resetting pizza stamps to 0 for customer:', customerId);
              const { error } = await supabase
                .from('customers')
                .update({ pizza_stamps: 0 })
                .eq('id', customerId);

              if (error) {
                console.error('❌ Error resetting pizza stamps:', error);
                Alert.alert('Erreur', 'Impossible de réinitialiser les tampons');
                return;
              }

              console.log('✅ Pizza stamps reset successfully');
              Alert.alert('Succès', 'Tampons pizza réinitialisés !');
              loadCustomers();
            } catch (error) {
              console.error('❌ Error resetting pizza stamps:', error);
              Alert.alert('Erreur', 'Une erreur est survenue');
            }
          },
        },
      ]
    );
  };

  const handleResetCrepeStamps = async (customerId: string, customerName: string) => {
    console.log('🔄 User tapped reset crepe stamps for customer:', customerId);
    Alert.alert(
      'Réinitialiser les tampons Crêpe',
      `Voulez-vous vraiment réinitialiser les tampons crêpe de ${customerName} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🔄 Resetting crepe stamps to 0 for customer:', customerId);
              const { error } = await supabase
                .from('customers')
                .update({ crepe_stamps: 0 })
                .eq('id', customerId);

              if (error) {
                console.error('❌ Error resetting crepe stamps:', error);
                Alert.alert('Erreur', 'Impossible de réinitialiser les tampons');
                return;
              }

              console.log('✅ Crepe stamps reset successfully');
              Alert.alert('Succès', 'Tampons crêpe réinitialisés !');
              loadCustomers();
            } catch (error) {
              console.error('❌ Error resetting crepe stamps:', error);
              Alert.alert('Erreur', 'Une erreur est survenue');
            }
          },
        },
      ]
    );
  };

  const handleOpenStatusModal = (customer: Customer) => {
    console.log('🔄 User tapped change status for customer:', customer.id);
    setSelectedCustomer(customer);
    setSelectedStatus(customer.statut || 'normal');
    setShowStatusModal(true);
  };

  const handleUpdateStatus = async () => {
    if (!selectedCustomer) return;

    console.log('📝 Updating customer status to:', selectedStatus);
    try {
      const { error } = await supabase
        .from('customers')
        .update({ statut: selectedStatus })
        .eq('id', selectedCustomer.id);

      if (error) {
        console.error('❌ Error updating status:', error);
        Alert.alert('Erreur', 'Impossible de modifier le statut');
        return;
      }

      console.log('✅ Status updated successfully');
      Alert.alert('✅ Succès', 'Statut modifié avec succès !');
      setShowStatusModal(false);
      loadCustomers();
    } catch (error) {
      console.error('❌ Error updating status:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    }
  };

  const handleSort = (field: SortField) => {
    console.log('🔄 User changed sort field to:', field);
    if (sortField === field) {
      // Toggle direction
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'or':
        return '#FFD700';
      case 'argent':
        return '#C0C0C0';
      case 'bronze':
        return '#CD7F32';
      default:
        return '#999';
    }
  };

  const getStatusLabel = (statut: string) => {
    switch (statut) {
      case 'or':
        return '🥇 Or';
      case 'argent':
        return '🥈 Argent';
      case 'bronze':
        return '🥉 Bronze';
      default:
        return '👤 Normal';
    }
  };

  if (loading) {
    return (
      <BackgroundWrapper>
        <SafeAreaView style={styles.container}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.light.primary} />
            <Text style={{ color: colors.text, marginTop: 12 }}>Chargement des clients...</Text>
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>Gestion des clients</Text>

          {/* Barre de recherche */}
          <GlassView
            style={[styles.searchContainer, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            <IconSymbol
              ios_icon_name="search"
              android_material_icon_name="search"
              size={20}
              color={colors.text}
            />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Rechercher par nom ou prénom..."
              placeholderTextColor={colors.text + '80'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')}>
                <IconSymbol
                  ios_icon_name="close"
                  android_material_icon_name="close"
                  size={20}
                  color={colors.text}
                />
              </Pressable>
            )}
          </GlassView>

          {/* Boutons de tri et filtres */}
          <View style={styles.sortContainer}>
            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'first_name' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('first_name')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'first_name' ? '#fff' : colors.text },
                ]}
              >
                Prénom {sortField === 'first_name' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'last_name' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('last_name')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'last_name' ? '#fff' : colors.text },
                ]}
              >
                Nom {sortField === 'last_name' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'statut' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('statut')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'statut' ? '#fff' : colors.text },
                ]}
              >
                Statut {sortField === 'statut' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'pizza_stamps' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('pizza_stamps')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'pizza_stamps' ? '#fff' : colors.text },
                ]}
              >
                🍕 Actuels {sortField === 'pizza_stamps' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'crepe_stamps' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('crepe_stamps')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'crepe_stamps' ? '#fff' : colors.text },
                ]}
              >
                🥞 Actuels {sortField === 'crepe_stamps' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'total_pizza_stamps' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('total_pizza_stamps')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'total_pizza_stamps' ? '#fff' : colors.text },
                ]}
              >
                🍕 Total {sortField === 'total_pizza_stamps' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: Colors.light.glass },
                sortField === 'total_crepe_stamps' && styles.sortButtonActive,
              ]}
              onPress={() => handleSort('total_crepe_stamps')}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: sortField === 'total_crepe_stamps' ? '#fff' : colors.text },
                ]}
              >
                🥞 Total {sortField === 'total_crepe_stamps' && (sortDirection === 'asc' ? '↑' : '↓')}
              </Text>
            </Pressable>
          </View>

          {/* Filtres de statut */}
          <View style={styles.sortContainer}>
            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: statusFilter === null ? Colors.light.primary : Colors.light.glass },
              ]}
              onPress={() => {
                console.log('🔄 User cleared status filter');
                setStatusFilter(null);
              }}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: statusFilter === null ? '#fff' : colors.text },
                ]}
              >
                Tous
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: statusFilter === 'normal' ? Colors.light.primary : Colors.light.glass },
              ]}
              onPress={() => {
                console.log('🔄 User filtered by status: normal');
                setStatusFilter('normal');
              }}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: statusFilter === 'normal' ? '#fff' : colors.text },
                ]}
              >
                👤 Normal
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: statusFilter === 'bronze' ? Colors.light.primary : Colors.light.glass },
              ]}
              onPress={() => {
                console.log('🔄 User filtered by status: bronze');
                setStatusFilter('bronze');
              }}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: statusFilter === 'bronze' ? '#fff' : colors.text },
                ]}
              >
                🥉 Bronze
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: statusFilter === 'argent' ? Colors.light.primary : Colors.light.glass },
              ]}
              onPress={() => {
                console.log('🔄 User filtered by status: argent');
                setStatusFilter('argent');
              }}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: statusFilter === 'argent' ? '#fff' : colors.text },
                ]}
              >
                🥈 Argent
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.sortButton,
                { backgroundColor: statusFilter === 'or' ? Colors.light.primary : Colors.light.glass },
              ]}
              onPress={() => {
                console.log('🔄 User filtered by status: or');
                setStatusFilter('or');
              }}
            >
              <Text
                style={[
                  styles.sortButtonText,
                  { color: statusFilter === 'or' ? '#fff' : colors.text },
                ]}
              >
                🥇 Or
              </Text>
            </Pressable>
          </View>

          {/* Liste des clients */}
          {filteredCustomers.length === 0 ? (
            <View style={{ alignItems: 'center', marginTop: 40 }}>
              <Text style={{ color: colors.text, fontSize: 16 }}>
                {searchQuery || statusFilter ? 'Aucun client trouvé' : 'Aucun client'}
              </Text>
            </View>
          ) : (
            filteredCustomers.map((customer) => (
              <GlassView
                key={customer.id}
                style={[styles.customerCard, { backgroundColor: Colors.light.glass }]}
                intensity={80}
              >
                <View style={styles.customerHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.customerName, { color: colors.text }]}>
                      {customer.first_name} {customer.last_name}
                    </Text>
                    <Text style={[styles.customerEmail, { color: colors.text }]}>
                      {customer.email}
                    </Text>
                  </View>
                  <Pressable
                    style={[styles.statusBadge, { backgroundColor: getStatusColor(customer.statut || 'normal') }]}
                    onPress={() => handleOpenStatusModal(customer)}
                  >
                    <Text style={styles.statusBadgeText}>{getStatusLabel(customer.statut || 'normal')}</Text>
                  </Pressable>
                </View>

                <View style={[styles.stampsContainer, { borderTopColor: Colors.light.border }]}>
                  <View style={styles.stampItem}>
                    <Text style={[styles.stampLabel, { color: colors.text }]}>Pizza Actuels</Text>
                    <Text style={[styles.stampValue, { color: Colors.light.primary }]}>
                      {customer.pizza_stamps}
                    </Text>
                  </View>
                  <View style={styles.stampItem}>
                    <Text style={[styles.stampLabel, { color: colors.text }]}>Crêpe Actuels</Text>
                    <Text style={[styles.stampValue, { color: Colors.light.secondary }]}>
                      {customer.crepe_stamps}
                    </Text>
                  </View>
                  <View style={styles.stampItem}>
                    <Text style={[styles.stampLabel, { color: colors.text }]}>Total Pizza</Text>
                    <Text style={[styles.stampValue, { color: Colors.light.primary }]}>
                      {customer.total_pizza_stamps}
                    </Text>
                  </View>
                  <View style={styles.stampItem}>
                    <Text style={[styles.stampLabel, { color: colors.text }]}>Total Crêpe</Text>
                    <Text style={[styles.stampValue, { color: Colors.light.secondary }]}>
                      {customer.total_crepe_stamps}
                    </Text>
                  </View>
                </View>

                <View style={styles.actionButtons}>
                  <Pressable
                    style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                    onPress={() => handleAddPizzaStamp(customer)}
                  >
                    <IconSymbol
                      ios_icon_name="plus"
                      android_material_icon_name="add"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>+1 🍕</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.actionButton, { backgroundColor: '#4CAF50' }]}
                    onPress={() => handleAddCrepeStamp(customer)}
                  >
                    <IconSymbol
                      ios_icon_name="plus"
                      android_material_icon_name="add"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>+1 🥞</Text>
                  </Pressable>
                </View>

                <View style={styles.actionButtons}>
                  <Pressable
                    style={[styles.actionButton, { backgroundColor: Colors.light.primary }]}
                    onPress={() =>
                      handleResetPizzaStamps(
                        customer.id,
                        `${customer.first_name} ${customer.last_name}`
                      )
                    }
                  >
                    <IconSymbol
                      ios_icon_name="refresh"
                      android_material_icon_name="refresh"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>Reset 🍕</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.actionButton, { backgroundColor: Colors.light.secondary }]}
                    onPress={() =>
                      handleResetCrepeStamps(
                        customer.id,
                        `${customer.first_name} ${customer.last_name}`
                      )
                    }
                  >
                    <IconSymbol
                      ios_icon_name="refresh"
                      android_material_icon_name="refresh"
                      size={16}
                      color="#fff"
                    />
                    <Text style={[styles.actionButtonText, { color: '#fff' }]}>Reset 🥞</Text>
                  </Pressable>
                </View>
              </GlassView>
            ))
          )}
        </ScrollView>

        {/* Status Modal */}
        <Modal
          visible={showStatusModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowStatusModal(false)}
        >
          <View style={styles.modalOverlay}>
            <GlassView style={styles.modalContent} intensity={90}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                Modifier le statut
              </Text>

              <Pressable
                style={[
                  styles.statusOption,
                  { borderColor: Colors.light.border },
                  selectedStatus === 'normal' && styles.statusOptionSelected,
                ]}
                onPress={() => setSelectedStatus('normal')}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    { color: selectedStatus === 'normal' ? Colors.light.primary : colors.text },
                  ]}
                >
                  👤 Normal
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.statusOption,
                  { borderColor: Colors.light.border },
                  selectedStatus === 'bronze' && styles.statusOptionSelected,
                ]}
                onPress={() => setSelectedStatus('bronze')}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    { color: selectedStatus === 'bronze' ? Colors.light.primary : colors.text },
                  ]}
                >
                  🥉 Bronze
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.statusOption,
                  { borderColor: Colors.light.border },
                  selectedStatus === 'argent' && styles.statusOptionSelected,
                ]}
                onPress={() => setSelectedStatus('argent')}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    { color: selectedStatus === 'argent' ? Colors.light.primary : colors.text },
                  ]}
                >
                  🥈 Argent
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.statusOption,
                  { borderColor: Colors.light.border },
                  selectedStatus === 'or' && styles.statusOptionSelected,
                ]}
                onPress={() => setSelectedStatus('or')}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    { color: selectedStatus === 'or' ? Colors.light.primary : colors.text },
                  ]}
                >
                  🥇 Or
                </Text>
              </Pressable>

              <View style={styles.modalButtons}>
                <Pressable
                  style={[styles.modalButton, { backgroundColor: Colors.light.glass }]}
                  onPress={() => setShowStatusModal(false)}
                >
                  <Text style={[styles.modalButtonText, { color: colors.text }]}>
                    Annuler
                  </Text>
                </Pressable>
                <Pressable
                  style={[styles.modalButton, { backgroundColor: Colors.light.primary }]}
                  onPress={handleUpdateStatus}
                >
                  <Text style={[styles.modalButtonText, { color: '#fff' }]}>
                    Confirmer
                  </Text>
                </Pressable>
              </View>
            </GlassView>
          </View>
        </Modal>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

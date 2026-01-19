
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  Platform,
} from 'react-native';
import { IconSymbol } from '@/components/IconSymbol';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';

type MenuItem = {
  id: number;
  name: string;
  price_small?: number;
  price_normal?: number;
  price?: number;
  ingredients: string;
  category: 'pizza' | 'sandwich' | 'panini' | 'crepe-sucree' | 'crepe-salee';
};

const MENU_ITEMS: MenuItem[] = [
  // PIZZAS
  { id: 1, name: 'JAMBON FROMAGE', price_small: 7.5, price_normal: 9, ingredients: 'Tomate, jambon, fromage, olives', category: 'pizza' },
  { id: 2, name: 'BOLOGNAISE', price_small: 7.5, price_normal: 9, ingredients: 'Tomate, fromage, steak haché', category: 'pizza' },
  { id: 3, name: 'NAPOLITAINE', price_small: 7.5, price_normal: 9, ingredients: 'Tomate, anchois, fromage, olives', category: 'pizza' },
  { id: 4, name: 'MERGUEZ', price_small: 7.5, price_normal: 9, ingredients: 'Tomate, fromage, merguez, olives', category: 'pizza' },
  { id: 5, name: 'PAYSANNE', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, saucisses, lardons, oignons, fromage', category: 'pizza' },
  { id: 6, name: 'POULET', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, fromage, poulet', category: 'pizza' },
  { id: 7, name: 'SICILIANA', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, fromage, chorizo, poivrons', category: 'pizza' },
  { id: 8, name: 'LORAINE', price_small: 8.5, price_normal: 10, ingredients: 'Lardon, fromage, œuf, crème fraîche', category: 'pizza' },
  { id: 9, name: 'VEGETARIENNE', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, fromage, poivrons, champignons, oignons, olives', category: 'pizza' },
  { id: 10, name: 'JAMBON SUPREME', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, jambon, œuf, crème fraîche, fromage, olives', category: 'pizza' },
  { id: 11, name: 'ORIENTALE', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, fromage, merguez, poivrons, œuf', category: 'pizza' },
  { id: 12, name: 'FERMIERE', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, fromage, lardons, roquefort, olives', category: 'pizza' },
  { id: 13, name: 'ROMAINE', price_small: 8.5, price_normal: 10, ingredients: 'Tomate, fromage, anchois, œuf, olives, oignons', category: 'pizza' },
  { id: 14, name: 'THON', price_small: 9.5, price_normal: 11, ingredients: 'Tomate, fromage, oignons, thon, olives', category: 'pizza' },
  { id: 15, name: 'ATOMICA', price_small: 9.5, price_normal: 11, ingredients: 'Tomate, fromage, jambon, œuf, poivrons, chorizo', category: 'pizza' },
  { id: 16, name: 'BOURGUIGNONNE', price_small: 9.5, price_normal: 11, ingredients: 'Lardon, fromage, steak, poivrons, oignons, olives', category: 'pizza' },
  { id: 17, name: 'CATALANE', price_small: 9, price_normal: 10.5, ingredients: 'Tomate, fromage, poivrons, champignons, oignons, chorizo', category: 'pizza' },
  { id: 18, name: 'SUPRÊME', price_small: 10.5, price_normal: 12, ingredients: 'Tomate, mozzarella, jambon, merguez, lardons, œuf, fromage', category: 'pizza' },
  { id: 19, name: 'HAWAIENNE', price_small: 10.5, price_normal: 12, ingredients: 'Tomate, poulet, ananas, crème fraîche, fromages, olives', category: 'pizza' },
  { id: 20, name: 'TARTIFLETTE', price_small: 10.5, price_normal: 12, ingredients: 'Tomate, pomme de terre, oignons, lardons, jambon, fromage', category: 'pizza' },
  { id: 21, name: 'CHÈVRE', price_small: 10.5, price_normal: 12, ingredients: 'Tomate, fromage, chèvre, champignons, olives', category: 'pizza' },
  { id: 22, name: 'CHEVRE MIEL', price_small: 10.5, price_normal: 12, ingredients: 'Tomate, chèvre, miel, fromage, noix', category: 'pizza' },
  { id: 23, name: 'POULET CURRY', price_small: 10.5, price_normal: 12, ingredients: 'Tomate, crème de curry, poulet, poivrons, oignons', category: 'pizza' },
  { id: 24, name: 'L\'ONCTUEUSE', price_small: 11.5, price_normal: 13, ingredients: 'Tomate, lardons, champignons, chorizo, poivrons, crème fraîche, fromage, olives', category: 'pizza' },
  { id: 25, name: '3 VIANDES', price_small: 11.5, price_normal: 13, ingredients: 'Tomate, fromage, poulet, steak hachée, merguez, oignons, olives', category: 'pizza' },
  { id: 26, name: 'PECHEUR', price_small: 11.5, price_normal: 13, ingredients: 'Tomate, fromage, thon, œuf, poivrons, oignons, olives', category: 'pizza' },
  { id: 27, name: '4 FROMAGES', price_small: 11.5, price_normal: 13, ingredients: 'Tomate, mozzarella, chèvre, roquefort, parmesan', category: 'pizza' },
  { id: 28, name: 'NORVÉGIENNE', price_small: 11.5, price_normal: 13, ingredients: 'Crème fraîche, fromage, champignons, saumon, œuf, oignons', category: 'pizza' },

  // SANDWICHS - Removed supplement info from id 106
  { id: 101, name: 'Sandwich', price: 4, ingredients: 'Œuf, jambon, fromage', category: 'sandwich' },
  { id: 102, name: 'Sandwich complet', price: 4.5, ingredients: 'Œuf, jambon, fromage, saucisse', category: 'sandwich' },
  { id: 103, name: 'Sandwich complet steak', price: 5, ingredients: 'Œuf, jambon, fromage, saucisse, steak', category: 'sandwich' },
  { id: 104, name: 'Sandwich complet merguez', price: 5, ingredients: 'Œuf, jambon, fromage, saucisse, merguez', category: 'sandwich' },
  { id: 105, name: 'Sandwich complet thon', price: 5, ingredients: 'Œuf, fromage, thon, oignon', category: 'sandwich' },
  { id: 106, name: 'Sandwich VG', price: 5, ingredients: 'Œuf, champignon, poivron, oignon', category: 'sandwich' },

  // PANINI - Removed supplement info from id 206
  { id: 201, name: 'Panini', price: 5, ingredients: 'Œuf, jambon, fromage', category: 'panini' },
  { id: 202, name: 'Panini complet', price: 5.5, ingredients: 'Œuf, jambon, fromage, saucisse', category: 'panini' },
  { id: 203, name: 'Panini complet steak', price: 6.5, ingredients: 'Œuf, jambon, fromage, saucisse, steak', category: 'panini' },
  { id: 204, name: 'Panini complet merguez', price: 6.5, ingredients: 'Œuf, jambon, fromage, saucisse, merguez', category: 'panini' },
  { id: 205, name: 'Panini complet thon', price: 6.5, ingredients: 'Œuf, fromage, thon, oignon', category: 'panini' },
  { id: 206, name: 'Panini VG', price: 6.5, ingredients: 'Œuf, champignon, poivron, oignon', category: 'panini' },

  // CRÊPES SUCRÉES - Removed supplement info from id 306
  { id: 301, name: 'Crêpe sucre', price: 2, ingredients: 'Sucre', category: 'crepe-sucree' },
  { id: 302, name: 'Crêpe Nutella', price: 2.5, ingredients: 'Nutella', category: 'crepe-sucree' },
  { id: 303, name: 'Crêpe confiture', price: 2.5, ingredients: 'Banane, goyave, ananas ou fraise', category: 'crepe-sucree' },
  { id: 304, name: 'Crêpe au miel', price: 3, ingredients: 'Miel', category: 'crepe-sucree' },
  { id: 305, name: 'Crêpe sucre et citron', price: 3, ingredients: 'Sucre, citron', category: 'crepe-sucree' },
  { id: 306, name: 'Crêpe crème de marron', price: 3, ingredients: 'Crème de marron', category: 'crepe-sucree' },

  // CRÊPES SALÉES - Removed supplement info from id 409
  { id: 401, name: 'Crêpe jambon, fromage', price: 3.5, ingredients: 'Jambon, fromage', category: 'crepe-salee' },
  { id: 402, name: 'Crêpe Simple', price: 4, ingredients: 'Saucisse, jambon, fromage', category: 'crepe-salee' },
  { id: 403, name: 'Crêpe poulet, fromage', price: 4.5, ingredients: 'Poulet, fromage', category: 'crepe-salee' },
  { id: 404, name: 'Crêpe complète', price: 4.5, ingredients: 'Œuf, jambon, saucisse, fromage', category: 'crepe-salee' },
  { id: 405, name: 'Crêpe thon, oignon, fromage', price: 4.5, ingredients: 'Thon, oignon, fromage', category: 'crepe-salee' },
  { id: 406, name: 'Crêpe Orientale', price: 4.5, ingredients: 'Merguez, poivrons, œuf, fromage', category: 'crepe-salee' },
  { id: 407, name: 'Crêpe VG', price: 5, ingredients: 'Champignons, poivron, oignons, fromage', category: 'crepe-salee' },
  { id: 408, name: 'Crêpe Rustica', price: 5.5, ingredients: 'Champignons, poivron, oignons, steak haché', category: 'crepe-salee' },
  { id: 409, name: 'Crêpe Carnivore', price: 6, ingredients: 'Fromage, viande hachée, merguez, poulet, jambon', category: 'crepe-salee' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF4D6',
  },
  stickyHeader: {
    backgroundColor: '#FFF4D6',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  scrollContent: {
    padding: 20,
    paddingTop: 0,
    paddingBottom: 100,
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
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#000000',
    fontWeight: '600',
    textAlign: 'center',
  },
  actionButton: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#10B981',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  promotionsButton: {
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#FF9500',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    gap: 12,
  },
  actionButtonText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fff',
  },
  filterContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 0,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  filterButtonActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  categoryHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  categoryNote: {
    fontSize: 13,
    color: '#6B7280',
    fontStyle: 'italic',
    marginBottom: 12,
    paddingHorizontal: 16,
    textAlign: 'center',
    lineHeight: 18,
  },
  menuItem: {
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  glassCard: {
    padding: 16,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    flex: 1,
  },
  priceContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  priceColumn: {
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '600',
    marginBottom: 2,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  priceSingle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  ingredients: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
});

export default function MenuScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const handleCall = () => {
    console.log('User tapped Commander button');
    const phoneNumber = Platform.OS === 'ios' ? 'telprompt:0690320964' : 'tel:0690320964';
    Linking.openURL(phoneNumber);
  };

  const handlePromotions = () => {
    console.log('User tapped Nos Promotions button on menu page');
    router.push('/(tabs)/promotions');
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case 'pizza': return 'PIZZAS';
      case 'sandwich': return 'SANDWICHS & PANINI';
      case 'panini': return 'SANDWICHS & PANINI';
      case 'crepe-sucree': return 'CRÊPES SUCRÉES';
      case 'crepe-salee': return 'CRÊPES SALÉES';
      default: return '';
    }
  };

  const getCategoryNote = (category: string) => {
    switch (category) {
      case 'sandwich':
        return 'Supplément 1€ disponible pour toutes les recettes de cette catégorie';
      case 'crepe-sucree':
        return 'Suppléments disponibles : Spéculos, Amande, Coco, Noix (+1€)';
      case 'crepe-salee':
        return 'Supplément 1€ disponible pour toutes les recettes de cette catégorie';
      default:
        return null;
    }
  };

  const filteredItems = selectedFilter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => {
        if (selectedFilter === 'crepe') {
          return item.category === 'crepe-sucree' || item.category === 'crepe-salee';
        }
        if (selectedFilter === 'sandwich') {
          return item.category === 'sandwich' || item.category === 'panini';
        }
        return item.category === selectedFilter;
      });

  // Group items by category, merging sandwich and panini
  const groupedItems: { [key: string]: MenuItem[] } = {};
  filteredItems.forEach(item => {
    // Merge sandwich and panini into one category
    const categoryKey = (item.category === 'sandwich' || item.category === 'panini') 
      ? 'sandwich' 
      : item.category;
    
    if (!groupedItems[categoryKey]) {
      groupedItems[categoryKey] = [];
    }
    groupedItems[categoryKey].push(item);
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Sticky Header Section */}
      <View style={styles.stickyHeader}>
        {/* Back Button with smaller size */}
        <Pressable style={styles.backButton} onPress={() => {
          console.log('User tapped back button on menu page');
          router.back();
        }}>
          <IconSymbol ios_icon_name="arrow.left" android_material_icon_name="arrow-back" size={20} color="#000000" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.title}>Notre Menu</Text>
          <Text style={styles.subtitle}>Nos délicieuses spécialités</Text>
        </View>

        {/* Commander Button - Light green */}
        <Pressable style={styles.actionButton} onPress={handleCall}>
          <View style={styles.actionButtonContent}>
            <IconSymbol ios_icon_name="phone.fill" android_material_icon_name="phone" size={22} color="#FFD700" />
            <Text style={styles.actionButtonText}>Commander</Text>
          </View>
        </Pressable>

        {/* Nos Promotions Button - Yellow-Orange, placed below Commander */}
        <Pressable style={styles.promotionsButton} onPress={handlePromotions}>
          <View style={styles.actionButtonContent}>
            <IconSymbol ios_icon_name="tag.fill" android_material_icon_name="local-offer" size={22} color="#FFD700" />
            <Text style={styles.actionButtonText}>Nos Promotions</Text>
          </View>
        </Pressable>

        {/* Filter Buttons - Sandwich filter now includes both Sandwich and Panini */}
        <View style={styles.filterContainer}>
          <Pressable 
            style={[styles.filterButton, selectedFilter === 'all' && styles.filterButtonActive]}
            onPress={() => {
              console.log('User selected filter: Tout');
              setSelectedFilter('all');
            }}
          >
            <Text style={[styles.filterButtonText, selectedFilter === 'all' && styles.filterButtonTextActive]}>
              Tout
            </Text>
          </Pressable>
          <Pressable 
            style={[styles.filterButton, selectedFilter === 'pizza' && styles.filterButtonActive]}
            onPress={() => {
              console.log('User selected filter: Pizza');
              setSelectedFilter('pizza');
            }}
          >
            <Text style={[styles.filterButtonText, selectedFilter === 'pizza' && styles.filterButtonTextActive]}>
              Pizza
            </Text>
          </Pressable>
          <Pressable 
            style={[styles.filterButton, selectedFilter === 'crepe' && styles.filterButtonActive]}
            onPress={() => {
              console.log('User selected filter: Crêpe');
              setSelectedFilter('crepe');
            }}
          >
            <Text style={[styles.filterButtonText, selectedFilter === 'crepe' && styles.filterButtonTextActive]}>
              Crêpe
            </Text>
          </Pressable>
          <Pressable 
            style={[styles.filterButton, selectedFilter === 'sandwich' && styles.filterButtonActive]}
            onPress={() => {
              console.log('User selected filter: Sandwich');
              setSelectedFilter('sandwich');
            }}
          >
            <Text style={[styles.filterButtonText, selectedFilter === 'sandwich' && styles.filterButtonTextActive]}>
              Sandwich
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        {/* Render items grouped by category */}
        {Object.keys(groupedItems).map((category) => {
          const categoryNote = getCategoryNote(category);
          return (
            <React.Fragment key={category}>
              <Text style={styles.categoryHeader}>{getCategoryTitle(category)}</Text>
              {categoryNote && (
                <Text style={styles.categoryNote}>{categoryNote}</Text>
              )}
              {groupedItems[category].map((item) => (
                <View key={item.id} style={styles.menuItem}>
                  <View style={styles.glassCard}>
                    <View style={styles.itemHeader}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <View style={styles.priceContainer}>
                        {item.price_small && item.price_normal ? (
                          <View style={styles.priceRow}>
                            <View style={styles.priceColumn}>
                              <Text style={styles.priceLabel}>Petite</Text>
                              <Text style={styles.price}>{item.price_small.toFixed(1)}€</Text>
                            </View>
                            <View style={styles.priceColumn}>
                              <Text style={styles.priceLabel}>Normale</Text>
                              <Text style={styles.price}>{item.price_normal.toFixed(1)}€</Text>
                            </View>
                          </View>
                        ) : (
                          <Text style={styles.priceSingle}>{item.price?.toFixed(1)}€</Text>
                        )}
                      </View>
                    </View>
                    <Text style={styles.ingredients}>{item.ingredients}</Text>
                  </View>
                </View>
              ))}
            </React.Fragment>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

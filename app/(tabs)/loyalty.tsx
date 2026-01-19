
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/contexts/AuthContext';
import { IconSymbol } from '@/components/IconSymbol';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Animated,
} from 'react-native';
import React, { useRef, useEffect } from 'react';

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
    marginBottom: 12,
    paddingVertical: 4,
  },
  backButtonText: {
    fontSize: 14,
    color: '#8B4513',
    fontWeight: '600',
    marginLeft: 4,
  },
  header: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000000',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    color: '#000000',
    textAlign: 'center',
    fontWeight: '500',
  },
  cardContainer: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '500',
  },
  cardDescription: {
    fontSize: 15,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  stampsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 16,
  },
  buttonPizza: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    backgroundColor: '#D32F2F',
  },
  buttonCrepe: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    backgroundColor: '#F57C00',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  infoTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 16,
    textAlign: 'center',
  },
  infoStep: { 
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    paddingTop: 4,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rewardBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 215, 0, 0.9)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  rewardText: {
    color: '#8B4513',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default function LoyaltyScreen() {
  const router = useRouter();
  const { customerData, loading } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#8B4513" />
          <Text style={{ marginTop: 16, color: '#8B4513', fontSize: 16 }}>
            Chargement de vos cartes...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const pizzaStamps = customerData?.pizza_stamps || 0;
  const crepeStamps = customerData?.crepe_stamps || 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back Button - Smaller size */}
        <Pressable style={styles.backButton} onPress={() => {
          console.log('User tapped back button on loyalty page');
          router.back();
        }}>
          <IconSymbol ios_icon_name="arrow.left" android_material_icon_name="arrow-back" size={20} color="#8B4513" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
          <Text style={styles.header}>Notre Concept</Text>
          <Text style={styles.subtitle}>
            Collectionnez des tampons et gagnez des récompenses !
          </Text>

          {/* Comment ça marche */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Comment ça marche ?</Text>

            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>
                Présentez votre carte de fidélité lors de votre commande
              </Text>
            </View>

            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>
                Recevez un tampon automatiquement sur votre carte
              </Text>
            </View>

            <View style={styles.infoStep}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>
                Après 10 tampons, profitez de votre récompense gratuite !
              </Text>
            </View>
          </View>

          {/* Carte Fidélité Pizza - Color #D32F2F */}
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              {pizzaStamps >= 10 && (
                <View style={styles.rewardBadge}>
                  <Text style={styles.rewardText}>🎉 RÉCOMPENSE !</Text>
                </View>
              )}
              
              <View style={styles.cardHeader}>
                <IconSymbol 
                  ios_icon_name="card.fill" 
                  android_material_icon_name="credit-card" 
                  size={48} 
                  color="#D32F2F" 
                />
                <View style={styles.cardTitleContainer}>
                  <Text style={styles.cardTitle}>Carte Pizza</Text>
                  <Text style={styles.cardSubtitle}>Pizza gratuite à 10 tampons</Text>
                </View>
              </View>

              <Text style={styles.cardDescription}>
                Chaque pizza achetée vous rapporte un tampon. Collectionnez-en 10 pour recevoir une pizza gratuite de votre choix !
              </Text>

              <Text style={styles.stampsText}>
                {pizzaStamps} / 10 tampons
              </Text>

              <Pressable
                style={styles.buttonPizza}
                onPress={() => {
                  console.log('User tapped Choisir Carte Fidélité Pizza button from loyalty page');
                  router.push({ pathname: '/loyalty-card', params: { type: 'pizza' } });
                }}
              >
                <Text style={styles.buttonText}>Choisir Carte Fidélité Pizza</Text>
              </Pressable>
            </View>
          </View>

          {/* Carte Fidélité Crêpe - Color #F57C00 */}
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              {crepeStamps >= 10 && (
                <View style={styles.rewardBadge}>
                  <Text style={styles.rewardText}>🎉 RÉCOMPENSE !</Text>
                </View>
              )}
              
              <View style={styles.cardHeader}>
                <IconSymbol 
                  ios_icon_name="card.fill" 
                  android_material_icon_name="credit-card" 
                  size={48} 
                  color="#F57C00" 
                />
                <View style={styles.cardTitleContainer}>
                  <Text style={styles.cardTitle}>Carte Crêpe</Text>
                  <Text style={styles.cardSubtitle}>Crêpe gratuite à 10 tampons</Text>
                </View>
              </View>

              <Text style={styles.cardDescription}>
                Chaque crêpe achetée vous rapporte un tampon. Collectionnez-en 10 pour recevoir une crêpe gratuite de votre choix !
              </Text>

              <Text style={styles.stampsText}>
                {crepeStamps} / 10 tampons
              </Text>

              <Pressable
                style={styles.buttonCrepe}
                onPress={() => {
                  console.log('User tapped Choisir Carte Fidélité Crêpe button from loyalty page');
                  router.push({ pathname: '/loyalty-card', params: { type: 'crepe' } });
                }}
              >
                <Text style={styles.buttonText}>Choisir Carte Fidélité Crêpe</Text>
              </Pressable>
            </View>
          </View>

        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

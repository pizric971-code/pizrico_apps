
import QRCode from 'react-native-qrcode-svg';
import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
  Animated,
} from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { IconSymbol } from '@/components/IconSymbol';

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
    color: '#000000',
    fontWeight: '600',
    marginLeft: 4,
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 32,
    color: '#000000',
    textAlign: 'center',
  },
  cardWrapper: {
    backgroundColor: '#fff',
    borderRadius: 28,
    padding: 28,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  cardIcon: {
    fontSize: 56,
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  qrCodeContainer: {
    alignItems: 'center',
    marginBottom: 24,
    padding: 20,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  qrCodeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  stampsContainer: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
  },
  stampsContainerPizza: {
    backgroundColor: '#FFEBEE',
  },
  stampsContainerCrepe: {
    backgroundColor: '#FFF3E0',
  },
  stampsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  stampCircle: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  stampFilledPizza: {
    backgroundColor: '#D32F2F',
    borderColor: '#D32F2F',
  },
  stampFilledCrepe: {
    backgroundColor: '#F57C00',
    borderColor: '#F57C00',
  },
  stampNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#999',
  },
  stampNumberFilled: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  stampsText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 16,
  },
  rewardBanner: {
    backgroundColor: 'rgba(255, 215, 0, 0.95)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  rewardText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981',
    textAlign: 'center',
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonPrimary: {
    backgroundColor: '#10B981',
  },
  buttonSwitchPizza: {
    backgroundColor: '#D32F2F',
  },
  buttonSwitchCrepe: {
    backgroundColor: '#F57C00',
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    textAlign: 'center',
  },
});

export default function LoyaltyCardScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { customerData, refreshCustomerData } = useAuth();
  const [loading, setLoading] = useState(false);
  const scaleAnims = useRef([...Array(10)].map(() => new Animated.Value(1))).current;
  
  // Déterminer le type de carte (pizza ou crepe)
  const cardType = params.type === 'crepe' ? 'crepe' : 'pizza';
  const stamps = cardType === 'pizza' 
    ? (customerData?.pizza_stamps || 0) 
    : (customerData?.crepe_stamps || 0);

  const isComplete = stamps >= 10;

  // QR Code data - contient l'email du client et le type de carte
  const qrCodeData = JSON.stringify({
    email: customerData?.email || '',
    type: cardType,
    stamps: stamps,
  });

  // QR Code color based on card type
  const qrCodeColor = cardType === 'pizza' ? '#D32F2F' : '#F57C00';

  useEffect(() => {
    // Animation des tampons remplis
    stamps > 0 && scaleAnims.slice(0, stamps).forEach((anim, index) => {
      Animated.sequence([
        Animated.delay(index * 100),
        Animated.spring(anim, {
          toValue: 1.2,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.spring(anim, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, [stamps, scaleAnims]);

  const handleRefreshStamps = async () => {
    console.log('🔄 User tapped Actualiser mes tampons button');
    setLoading(true);
    try {
      await refreshCustomerData();
      Alert.alert('✅ Succès', 'Vos tampons ont été actualisés avec succès !');
    } catch (error) {
      console.error('Error refreshing stamps:', error);
      Alert.alert('❌ Erreur', 'Impossible de rafraîchir les tampons. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const handleSwitchCard = () => {
    console.log('🔄 User tapped switch card button');
    const newType = cardType === 'pizza' ? 'crepe' : 'pizza';
    router.setParams({ type: newType });
  };

  if (!customerData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#10B981" />
          <Text style={{ marginTop: 16, color: '#10B981', fontSize: 16 }}>
            Chargement de votre carte...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back Button - Smaller size */}
        <Pressable style={styles.backButton} onPress={() => {
          console.log('User tapped back button on loyalty-card page');
          router.back();
        }}>
          <IconSymbol ios_icon_name="arrow.left" android_material_icon_name="arrow-back" size={20} color="#000000" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        <Text style={styles.header}>
          Ma Carte {cardType === 'pizza' ? 'Pizza' : 'Crêpe'}
        </Text>

        <View style={styles.cardWrapper}>
          {isComplete && (
            <View style={styles.rewardBanner}>
              <Text style={styles.rewardText}>
                🎉 Félicitations ! Vous avez gagné une {cardType === 'pizza' ? 'pizza' : 'crêpe'} gratuite !
              </Text>
            </View>
          )}

          {/* QR Code with colored QR based on card type */}
          <View style={styles.qrCodeContainer}>
            <Text style={styles.qrCodeLabel}>Présentez ce QR Code en caisse</Text>
            <QRCode
              value={qrCodeData}
              size={200}
              backgroundColor="white"
              color={qrCodeColor}
            />
          </View>

          {/* Tampons with colored stamps based on card type */}
          <View style={[
            styles.stampsContainer,
            cardType === 'pizza' ? styles.stampsContainerPizza : styles.stampsContainerCrepe
          ]}>
            <Text style={styles.stampsText}>{stamps} / 10 tampons</Text>

            <View style={styles.stampsGrid}>
              {[...Array(10)].map((_, index) => (
                <Animated.View
                  key={index}
                  style={[
                    styles.stampCircle,
                    index < stamps && (cardType === 'pizza' ? styles.stampFilledPizza : styles.stampFilledCrepe),
                    { transform: [{ scale: scaleAnims[index] }] },
                  ]}
                >
                  {index < stamps ? (
                    <IconSymbol
                      ios_icon_name="checkmark"
                      android_material_icon_name="check"
                      size={32}
                      color="#FFFFFF"
                    />
                  ) : (
                    <Text style={styles.stampNumber}>{index + 1}</Text>
                  )}
                </Animated.View>
              ))}
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Pressable
              style={[styles.button, styles.buttonPrimary]}
              onPress={handleRefreshStamps}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? '⏳ Actualisation...' : '🔄 Actualiser mes tampons'}
              </Text>
            </Pressable>

            {/* Switch card button - Color based on opposite card type */}
            <Pressable
              style={[
                styles.button, 
                cardType === 'pizza' ? styles.buttonSwitchCrepe : styles.buttonSwitchPizza
              ]}
              onPress={handleSwitchCard}
            >
              <Text style={styles.buttonText}>
                {cardType === 'pizza' 
                  ? 'Carte Crêpe' 
                  : 'Carte Pizza'}
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Astuce</Text>
          <Text style={styles.infoText}>
            Présentez cette carte lors de votre prochaine commande pour recevoir votre tampon. 
            N&apos;oubliez pas d&apos;actualiser après chaque achat !
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

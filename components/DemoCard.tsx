
import React from 'react';
import { View, Text, StyleSheet, Pressable, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import { IconSymbol } from './IconSymbol';

type DemoCardProps = {
  item: {
    title: string;
    route: string;
    icon: string;
    androidIcon?: string;
    description: string;
    color: string;
    backgroundImage?: any;
  };
};

export function DemoCard({ item }: DemoCardProps) {
  const router = useRouter();

  // Special handling for loyalty section
  if (item.route === 'loyalty-section') {
    return (
      <View style={styles.loyaltySection}>
        <View style={[styles.loyaltySectionContainer, { backgroundColor: item.color }]}>
          <Text style={styles.loyaltySectionTitle}>{item.title}</Text>
          
          {/* Comment ça marche button with same color as Commander button (#10B981) */}
          <Pressable
            style={({ pressed }) => [
              styles.howItWorksButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => {
              console.log('User tapped Comment ça marche button');
              router.push('/(tabs)/loyalty');
            }}
          >
            <Text style={styles.howItWorksButtonText}>Comment ça marche ?</Text>
          </Pressable>

          {/* Pizza and Crêpe buttons with new images - NO transparency */}
          <View style={styles.loyaltyCardsContainer}>
            {/* Pizza Card Button - using new pizza image */}
            <Pressable
              style={({ pressed }) => [
                styles.loyaltyCardButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => {
                console.log('User tapped Pizza loyalty card');
                router.push('/(tabs)/loyalty-card?type=pizza');
              }}
            >
              <ImageBackground
                source={require('@/assets/images/5709480a-1906-4f9d-9f74-1a1f4ef1cabc.jpeg')}
                style={styles.cardBackgroundImage}
                imageStyle={styles.cardBackgroundImageStyle}
              >
                <Text style={styles.loyaltyCardButtonText}>Pizza</Text>
              </ImageBackground>
            </Pressable>

            {/* Crêpe Card Button - using new crepe image */}
            <Pressable
              style={({ pressed }) => [
                styles.loyaltyCardButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={() => {
                console.log('User tapped Crêpe loyalty card');
                router.push('/(tabs)/loyalty-card?type=crepe');
              }}
            >
              <ImageBackground
                source={require('@/assets/images/73fa8e97-6ef6-4378-84ac-c3d6d552d3bb.jpeg')}
                style={styles.cardBackgroundImage}
                imageStyle={styles.cardBackgroundImageStyle}
              >
                <Text style={styles.loyaltyCardButtonText}>Crêpe</Text>
              </ImageBackground>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  // Regular card rendering for other items - with subtitle if available
  const handlePress = () => {
    console.log(`User tapped ${item.title} card`);
    router.push(item.route as any);
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: item.color },
        pressed && styles.cardPressed,
      ]}
      onPress={handlePress}
    >
      <View style={styles.cardContent}>
        <View style={styles.cardTextContainer}>
          <Text style={styles.title}>{item.title}</Text>
          {item.description ? (
            <Text style={styles.subtitle}>{item.description}</Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
  },
  cardTextContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#fff',
    textAlign: 'center',
    marginTop: 4,
    fontWeight: '500',
  },
  
  // Loyalty section styles
  loyaltySection: {
    marginBottom: 12,
  },
  loyaltySectionContainer: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  loyaltySectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 16,
  },
  howItWorksButton: {
    backgroundColor: '#10B981', // Same color as Commander button
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  howItWorksButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  loyaltyCardsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  loyaltyCardButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    height: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardBackgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBackgroundImageStyle: {
    borderRadius: 16,
    opacity: 1.0,
  },
  loyaltyCardButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});

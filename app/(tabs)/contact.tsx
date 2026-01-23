
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { IconSymbol } from '@/components/IconSymbol';
import { useRouter } from 'expo-router';

export default function ContactScreen() {
  const theme = useTheme();
  const router = useRouter();

  const handleCall = () => {
    console.log('User tapped Appelez nous button');
    Linking.openURL('tel:0690320964');
  };

  const handleEmail = () => {
    console.log('User tapped Écrivez nous button');
    Linking.openURL('mailto:pizric971@gmail.com');
  };

  const handleGetDirections = () => {
    console.log('User tapped Obtenir l\'itinéraire button');
    const address = 'Parking du collège Germain Saint Ruff 97130 Capesterre-Belle-Eau';
    const encodedAddress = encodeURIComponent(address);
    
    if (Platform.OS === 'ios') {
      Linking.openURL(`maps://app?daddr=${encodedAddress}`);
    } else {
      Linking.openURL(`google.navigation:q=${encodedAddress}`);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.contentContainer,
          Platform.OS !== 'ios' && styles.contentContainerWithTabBar
        ]}
      >
        {/* Back Button */}
        <Pressable style={styles.backButton} onPress={() => {
          console.log('User tapped back button on contact page');
          router.back();
        }}>
          <IconSymbol ios_icon_name="arrow.left" android_material_icon_name="arrow-back" size={24} color="#000000" />
          <Text style={styles.backButtonText}>Retour</Text>
        </Pressable>

        <Text style={styles.title}>Contactez-nous</Text>

        {/* Opening Hours */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <IconSymbol ios_icon_name="clock" android_material_icon_name="schedule" size={28} color="#10B981" />
            <Text style={styles.cardTitle}>
              Horaires d&apos;ouverture
            </Text>
          </View>
          <View style={styles.hoursContainer}>
            <Text style={styles.hoursText}>
              Lundi - Samedi
            </Text>
            <Text style={styles.hoursTime}>
              16h45 - 21h45
            </Text>
          </View>
          <View style={styles.closedContainer}>
            <Text style={styles.closedText}>
              Fermé le dimanche
            </Text>
          </View>
        </View>

        {/* Address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <IconSymbol ios_icon_name="location" android_material_icon_name="location-on" size={28} color="#10B981" />
            <Text style={styles.cardTitle}>
              Adresse
            </Text>
          </View>
          <Text style={styles.addressText}>
            Parking du collège Germain Saint Ruff{'\n'}
            97130 Capesterre-Belle-Eau
          </Text>
          <Pressable onPress={handleGetDirections} style={styles.button}>
            <View style={styles.buttonContent}>
              <IconSymbol ios_icon_name="location" android_material_icon_name="directions" size={20} color="#fff" />
              <Text style={styles.buttonText}>Obtenir l&apos;itinéraire</Text>
            </View>
          </Pressable>
        </View>

        {/* Contact Buttons - Updated labels and removed subtexts */}
        <View style={styles.contactButtons}>
          <Pressable onPress={handleCall} style={styles.contactButton}>
            <View style={styles.contactButtonContent}>
              <IconSymbol ios_icon_name="phone" android_material_icon_name="phone" size={32} color="#10B981" />
              <Text style={styles.contactButtonTitle}>
                Appelez nous
              </Text>
            </View>
          </Pressable>

          <Pressable onPress={handleEmail} style={styles.contactButton}>
            <View style={styles.contactButtonContent}>
              <IconSymbol ios_icon_name="envelope" android_material_icon_name="email" size={32} color="#10B981" />
              <Text style={styles.contactButtonTitle}>
                Écrivez nous
              </Text>
            </View>
          </Pressable>
        </View>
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
  },
  contentContainerWithTabBar: {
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#000000',
  },
  card: {
    padding: 24,
    borderRadius: 12,
    marginBottom: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  hoursContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  hoursText: {
    fontSize: 16,
    color: '#6B7280',
  },
  hoursTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  closedContainer: {
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(16, 185, 129, 0.2)',
  },
  closedText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#DC2626',
  },
  addressText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
    color: '#6B7280',
  },
  button: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    overflow: 'hidden',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  contactButton: {
    flex: 1,
  },
  contactButtonContent: {
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  contactButtonTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000000',
  },
});

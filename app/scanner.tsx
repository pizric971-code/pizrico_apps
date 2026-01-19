
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useTheme } from '@react-navigation/native';
import { IconSymbol } from '@/components/IconSymbol';
import { GlassView } from 'expo-glass-effect';
import { supabase } from './integrations/supabase/client';
import Button from '@/components/button';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();
  const { colors } = useTheme();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
        <Stack.Screen options={{ headerShown: true, title: 'Scanner QR Code' }} />
        <View style={styles.permissionContainer}>
          <IconSymbol 
            ios_icon_name="camera" 
            android_material_icon_name="camera" 
            size={80} 
            color={colors.text + '40'} 
          />
          <Text style={[styles.permissionText, { color: colors.text }]}>
            Nous avons besoin de votre permission pour utiliser la caméra
          </Text>
          <Button onPress={requestPermission}>
            Autoriser la caméra
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    
    console.log('📷 QR Code scanned - raw data:', data);
    setScanned(true);

    try {
      // Parse QR code data (format: JSON with email, type, stamps)
      let qrData;
      try {
        qrData = JSON.parse(data);
      } catch (parseError) {
        console.error('❌ Failed to parse QR code JSON:', parseError);
        Alert.alert('Erreur', 'QR Code invalide - format incorrect');
        setScanned(false);
        return;
      }

      const { email, type } = qrData;
      
      console.log('📋 Parsed QR data - email:', email, 'type:', type);

      if (!email || !type || (type !== 'pizza' && type !== 'crepe')) {
        console.error('❌ Invalid QR code data - email:', email, 'type:', type);
        Alert.alert('Erreur', 'QR Code invalide - données manquantes ou incorrectes');
        setScanned(false);
        return;
      }

      // Get current customer data by email
      console.log('🔍 Looking up customer by email:', email);
      const { data: customer, error: fetchError } = await supabase
        .from('customers')
        .select('*')
        .eq('email', email)
        .single();

      if (fetchError || !customer) {
        console.error('❌ Customer not found - error:', fetchError);
        Alert.alert('Erreur', 'Client non trouvé');
        setScanned(false);
        return;
      }

      console.log('✅ Customer found:', customer.first_name, customer.last_name);

      // Determine which stamp field to update
      const stampField = type === 'pizza' ? 'pizza_stamps' : 'crepe_stamps';
      const totalStampField = type === 'pizza' ? 'total_pizza_stamps' : 'total_crepe_stamps';
      const currentStamps = customer[stampField];
      const currentTotalStamps = customer[totalStampField] || 0;
      
      // CRITICAL: Only increment by +1
      const newStamps = currentStamps + 1;
      const newTotalStamps = currentTotalStamps + 1;

      console.log('📊 Current stamps:', currentStamps, '→ New stamps:', newStamps);
      console.log('📊 Current total stamps:', currentTotalStamps, '→ New total stamps (ONLY +1):', newTotalStamps);

      // Check if reward is earned (10 stamps)
      const isReward = newStamps >= 10;
      const finalStamps = isReward ? 0 : newStamps;

      console.log('🎁 Is reward?', isReward, '→ Final stamps:', finalStamps);

      // Update customer stamps - ALWAYS increment total_stamps by ONLY +1, reset current stamps if reward
      const { error: updateError } = await supabase
        .from('customers')
        .update({
          [stampField]: finalStamps,
          [totalStampField]: newTotalStamps, // ONLY +1 increment
        })
        .eq('id', customer.id);

      if (updateError) {
        console.error('❌ Error updating stamps:', updateError);
        Alert.alert('Erreur', 'Erreur lors de la mise à jour');
        setScanned(false);
        return;
      }

      console.log('✅ Stamps updated successfully - total stamps incremented by +1 only');

      // 🆕 Record stamp addition in historique table
      console.log('📝 Recording stamp addition in historique table');
      const { error: historiqueError } = await supabase
        .from('historique')
        .insert([
          {
            customer_id: customer.id,
            customer_email: customer.email,
            card_type: type,
            stamp_count: 1, // Always 1 per scan
          }
        ]);

      if (historiqueError) {
        console.error('❌ Error recording in historique:', historiqueError);
        // Don't fail the whole operation if historique fails
      } else {
        console.log('✅ Stamp addition recorded in historique');
      }

      // Show success message
      if (isReward) {
        setSuccessMessage(`🎉 Félicitations ${customer.first_name} !\nVous avez gagné une ${type === 'pizza' ? 'pizza' : 'crêpe'} gratuite !`);
      } else {
        setSuccessMessage(`✅ Tampon ajouté pour ${customer.first_name} ${customer.last_name}\n${finalStamps}/10 tampons ${type === 'pizza' ? '🍕' : '🥞'}`);
      }
      setShowSuccess(true);

      // Reset after 3 seconds
      setTimeout(() => {
        console.log('🔄 Resetting scanner');
        setShowSuccess(false);
        setScanned(false);
      }, 3000);

    } catch (error) {
      console.error('❌ Scan error:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
      setScanned(false);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{ 
          headerShown: true, 
          title: 'Scanner QR Code',
          headerBackTitle: 'Retour'
        }} 
      />
      
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      >
        <View style={styles.overlay}>
          <View style={styles.scanArea}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
          
          <Text style={styles.instructionText}>
            Placez le QR Code de la carte de fidélité dans le cadre
          </Text>
        </View>
      </CameraView>

      {/* Success Modal */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <GlassView style={styles.successModal}>
            <IconSymbol 
              ios_icon_name="checkmark.circle.fill" 
              android_material_icon_name="check-circle" 
              size={60} 
              color="#4CAF50" 
            />
            <Text style={styles.successText}>{successMessage}</Text>
          </GlassView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 20,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#FFF',
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  instructionText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 40,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successModal: {
    padding: 32,
    borderRadius: 20,
    alignItems: 'center',
    minWidth: 280,
    maxWidth: 320,
  },
  successText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});

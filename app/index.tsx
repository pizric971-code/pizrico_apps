
import React, { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { View, ActivityIndicator, Text } from 'react-native';

export default function Index() {
  const { session, customerData, loading } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Petit délai pour s'assurer que tout est initialisé
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  console.log('🏠 Index screen - loading:', loading, 'session:', !!session, 'customerData:', !!customerData, 'isReady:', isReady);

  // Afficher un loader pendant la vérification de la session
  if (loading || !isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFF4D6' }}>
        <ActivityIndicator size="large" color="#8B4513" />
        <Text style={{ marginTop: 16, color: '#8B4513', fontSize: 16 }}>
          Chargement...
        </Text>
      </View>
    );
  }

  // Si l'utilisateur est connecté, rediriger vers la page appropriée
  if (session && customerData) {
    console.log('✅ User authenticated, redirecting to:', customerData.type === 'admin' ? 'admin' : 'home');
    if (customerData.type === 'admin') {
      return <Redirect href="/(admin)/main" />;
    }
    return <Redirect href="/(tabs)/(home)/" />;
  }

  // Sinon, rediriger vers la page de connexion
  console.log('❌ No session, redirecting to login');
  return <Redirect href="/(auth)/login" />;
}

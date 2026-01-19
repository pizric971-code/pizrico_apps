
import React from "react";
import { FlatList, StyleSheet, View, Text, Image } from "react-native";
import { useTheme } from "@react-navigation/native";
import { modalDemos } from "@/components/homeData";
import { DemoCard } from "@/components/DemoCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@/contexts/AuthContext";

export default function HomeScreen() {
  const theme = useTheme();
  const { customerData } = useAuth();

  // Récupérer le prénom du client
  const firstName = customerData?.first_name || 'Client';
  const greeting = `Bienvenue ${firstName} !`;

  return (
    <View style={[styles.container, { backgroundColor: '#FFF4D6' }]}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          {/* Logo at the top */}
          <View style={styles.logoContainer}>
            <Image
              source={require('@/assets/images/887039a6-de1f-4cee-aad8-97181e4d3cf9.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          {/* Greeting below the logo */}
          <Text style={styles.headerSubtitle}>{greeting}</Text>
        </View>
        
        <FlatList
          data={modalDemos}
          renderItem={({ item }) => <DemoCard item={item} />}
          keyExtractor={(item) => item.route}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
    alignItems: 'center',
  },
  logoContainer: {
    marginVertical: 8,
    alignItems: 'center',
  },
  logo: {
    width: 170,
    height: 120,
  },
  headerSubtitle: {
    fontSize: 23,
    color: '#000000',
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 8,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    paddingTop: 8,
  },
});

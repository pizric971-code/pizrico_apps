
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { useTheme } from '@react-navigation/native';
import Button from '@/components/button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../integrations/supabase/client';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { IconSymbol } from '@/components/IconSymbol';

export default function LoginScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async () => {
    console.log('=== DÉBUT CONNEXION ===');
    
    if (!email || !password) {
      console.log('❌ Champs vides');
      setError('Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const normalizedEmail = email.trim().toLowerCase();
      console.log('📧 Email normalisé:', normalizedEmail);
      
      // Étape 1: Vérifier si l'email existe dans la table customers
      console.log('🔍 Vérification de l\'existence de l\'email dans la table customers...');
      
      const { data: customerCheck, error: customerCheckError } = await supabase
        .from('customers')
        .select('email, id, first_name, last_name')
        .eq('email', normalizedEmail)
        .maybeSingle();

      console.log('📊 Résultat de la vérification:', {
        customerFound: !!customerCheck,
        error: customerCheckError,
        data: customerCheck
      });

      if (customerCheckError) {
        console.error('❌ Erreur lors de la vérification du client:', customerCheckError);
        console.error('Détails de l\'erreur:', JSON.stringify(customerCheckError, null, 2));
        setError('Une erreur est survenue lors de la vérification. Veuillez réessayer.');
        setLoading(false);
        return;
      }

      // Si l'email n'existe pas dans customers
      if (!customerCheck) {
        console.log('❌ Email non trouvé dans la table customers');
        setError('Mail inconnu');
        setLoading(false);
        return;
      }

      console.log('✅ Email trouvé dans la table customers:', customerCheck.email);

      // Étape 2: Tenter l'authentification avec Supabase Auth
      console.log('🔐 Tentative d\'authentification avec Supabase Auth...');
      
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password: password,
      });

      console.log('📊 Résultat de l\'authentification:', {
        success: !!authData.session,
        error: authError,
        userId: authData.user?.id
      });

      if (authError) {
        console.error('❌ Erreur d\'authentification:', authError);
        console.error('Code d\'erreur:', authError.status);
        console.error('Message:', authError.message);
        
        // Si l'authentification échoue, c'est que le mot de passe est incorrect
        // (car on a déjà vérifié que l'email existe)
        setError('Mot de passe incorrect');
        setLoading(false);
        return;
      }

      console.log('✅ Authentification réussie !');
      console.log('👤 Utilisateur:', authData.user?.email);
      console.log('🎫 Session créée');
      console.log('💾 Remember me:', rememberMe);
      
      // Attendre un court instant pour que l'AuthContext détecte le changement
      // puis rediriger vers la page d'accueil
      setTimeout(() => {
        console.log('🚀 Navigation vers la page d\'accueil');
        setLoading(false);
        router.replace('/');
      }, 500);
      
      console.log('=== FIN CONNEXION (SUCCÈS) ===');
      
    } catch (error: any) {
      console.error('❌ Erreur inattendue lors de la connexion:', error);
      console.error('Stack trace:', error.stack);
      setError('Une erreur inattendue est survenue. Veuillez réessayer.');
      setLoading(false);
    }
  };

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.content}>
              {/* Logo above the title */}
              <View style={styles.logoContainer}>
                <Image
                  source={require('@/assets/images/887039a6-de1f-4cee-aad8-97181e4d3cf9.png')}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.title}>Connexion</Text>

              <GlassView intensity={100} style={styles.formContainer}>
                {error ? (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : null}

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Email</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Votre email"
                    placeholderTextColor="rgba(0, 0, 0, 0.25)"
                    value={email}
                    onChangeText={(text) => {
                      console.log('📝 Email saisi:', text);
                      setEmail(text);
                      setError('');
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Mot de passe</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Votre mot de passe"
                    placeholderTextColor="rgba(0, 0, 0, 0.25)"
                    value={password}
                    onChangeText={(text) => {
                      console.log('📝 Mot de passe saisi (longueur):', text.length);
                      setPassword(text);
                      setError('');
                    }}
                    secureTextEntry
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                {/* Remember Me Checkbox */}
                <Pressable 
                  style={styles.checkboxContainer}
                  onPress={() => {
                    console.log('User toggled remember me:', !rememberMe);
                    setRememberMe(!rememberMe);
                  }}
                >
                  <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                    {rememberMe && (
                      <IconSymbol 
                        ios_icon_name="checkmark" 
                        android_material_icon_name="check" 
                        size={16} 
                        color="#fff" 
                      />
                    )}
                  </View>
                  <Text style={styles.checkboxLabel}>Se souvenir de moi</Text>
                </Pressable>

                <Button 
                  onPress={handleLogin} 
                  loading={loading}
                  size="lg"
                  style={styles.button}
                >
                  Se connecter
                </Button>

                <Pressable onPress={() => router.push('/(auth)/forgot-password')}>
                  <Text style={styles.linkText}>Mot de passe oublié ?</Text>
                </Pressable>

                <Pressable onPress={() => router.push('/(auth)/register')}>
                  <Text style={styles.linkText}>S&apos;inscrire</Text>
                </Pressable>
              </GlassView>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 170,
    height: 120,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 30,
    textAlign: 'center',
  },
  formContainer: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  errorContainer: {
    backgroundColor: '#fee',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#fcc',
  },
  errorText: {
    color: '#c00',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.15)',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#000',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#D4B896',
    borderColor: '#D4B896',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
  },
  button: {
    marginTop: 10,
  },
  linkText: {
    color: '#000000',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    fontWeight: '600',
  },
});


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  ActivityIndicator,
  TextInput,
  Platform,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassView } from 'expo-glass-effect';
import { IconSymbol } from '@/components/IconSymbol';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { Colors } from '@/constants/Colors';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '@/app/integrations/supabase/client';
import DateTimePicker from '@react-native-community/datetimepicker';

const CIBLE_OPTIONS = ['normal', 'bronze', 'argent', 'or'];
const TYPE_OPTIONS = ['Promotion', 'Information', 'Événement'];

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
  formCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  cibleContainer: {
    marginBottom: 16,
  },
  cibleOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cibleOption: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    minWidth: 100,
    alignItems: 'center',
  },
  cibleOptionSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary + '20',
  },
  cibleOptionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  typeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  typeOption: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    minWidth: 120,
    alignItems: 'center',
  },
  typeOptionSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary + '20',
  },
  typeOptionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  datePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  datePickerText: {
    fontSize: 16,
  },
  submitButton: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  cancelButton: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default function EditCampaignScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [campaign, setCampaign] = useState<any>(null);
  
  // Form fields
  const [titre, setTitre] = useState('');
  const [type, setType] = useState('Promotion');
  const [description, setDescription] = useState('');
  const [dateFin, setDateFin] = useState<Date | null>(null);
  const [cibles, setCibles] = useState<string[]>([]);
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    console.log('📋 EditCampaignScreen mounted - loading campaign:', id);
    loadCampaign();
  }, [id]);

  const loadCampaign = async () => {
    try {
      console.log('📥 Fetching campaign from database:', id);
      setLoading(true);
      const { data, error } = await supabase
        .from('campagnes')
        .select('*')
        .eq('id', id)
        .single();

      if (error || !data) {
        console.error('❌ Error loading campaign:', error);
        Alert.alert('Erreur', 'Impossible de charger la campagne');
        router.back();
        return;
      }

      console.log('✅ Campaign loaded:', data);
      setCampaign(data);
      
      // Set form fields
      setTitre(data.titre || '');
      setType(data.type || 'Promotion');
      setDescription(data.message || '');
      setDateFin(data.date_fin ? new Date(data.date_fin) : null);
      
      // Parse cibles from comma-separated string
      if (data.cible) {
        const ciblesArray = data.cible.split(',').map((c: string) => c.trim());
        setCibles(ciblesArray);
        console.log('🎯 Parsed cibles:', ciblesArray);
      }
    } catch (error) {
      console.error('❌ Error loading campaign:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const toggleCible = (cible: string) => {
    console.log('🎯 User toggled cible:', cible);
    if (cibles.includes(cible)) {
      setCibles(cibles.filter(c => c !== cible));
    } else {
      setCibles([...cibles, cible]);
    }
  };

  const formatDateShort = (date: Date | null) => {
    if (!date) return 'Sélectionner une date';
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const handleSubmit = async () => {
    console.log('💾 User tapped save changes button');

    // Validation
    if (!titre.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir un titre');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir une description');
      return;
    }

    if (cibles.length === 0) {
      Alert.alert('Erreur', 'Veuillez sélectionner au moins une cible');
      return;
    }

    try {
      setSaving(true);
      
      // Join cibles array into comma-separated string
      const cibleString = cibles.join(',');

      console.log('📤 Updating campaign with:', {
        titre,
        type,
        message: description,
        date_fin: dateFin ? dateFin.toISOString().split('T')[0] : null,
        cible: cibleString,
      });

      const { error } = await supabase
        .from('campagnes')
        .update({
          titre: titre,
          type: type,
          message: description,
          date_fin: dateFin ? dateFin.toISOString().split('T')[0] : null,
          cible: cibleString,
        })
        .eq('id', id);

      if (error) {
        console.error('❌ Error updating campaign:', error);
        Alert.alert('Erreur', `Impossible de modifier la campagne: ${error.message}`);
        return;
      }

      console.log('✅ Campaign updated successfully');
      Alert.alert('Succès', 'Campagne modifiée avec succès !', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      console.error('❌ Error updating campaign:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <BackgroundWrapper>
        <SafeAreaView style={styles.container}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.light.primary} />
            <Text style={{ color: colors.text, marginTop: 12 }}>
              Chargement de la campagne...
            </Text>
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  if (!campaign) {
    return null;
  }

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            Modifier la campagne
          </Text>

          <GlassView
            style={[styles.formCard, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            {/* Titre */}
            <Text style={[styles.label, { color: colors.text }]}>
              Titre *
            </Text>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Titre de la campagne"
              placeholderTextColor="#999"
              value={titre}
              onChangeText={setTitre}
            />

            {/* Type */}
            <Text style={[styles.label, { color: colors.text }]}>
              Type *
            </Text>
            <View style={styles.typeOptions}>
              {TYPE_OPTIONS.map((typeOption) => (
                <Pressable
                  key={typeOption}
                  style={[
                    styles.typeOption,
                    { borderColor: Colors.light.border },
                    type === typeOption && styles.typeOptionSelected,
                  ]}
                  onPress={() => setType(typeOption)}
                >
                  <Text
                    style={[
                      styles.typeOptionText,
                      {
                        color: type === typeOption
                          ? Colors.light.primary
                          : colors.text,
                      },
                    ]}
                  >
                    {typeOption}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Description */}
            <Text style={[styles.label, { color: colors.text }]}>
              Description *
            </Text>
            <TextInput
              style={[styles.input, styles.textArea, { color: colors.text }]}
              placeholder="Description de la campagne"
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />

            {/* Date de fin */}
            <Text style={[styles.label, { color: colors.text }]}>
              Date de fin
            </Text>
            <Pressable
              style={styles.datePickerButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={[styles.datePickerText, { color: colors.text }]}>
                {formatDateShort(dateFin)}
              </Text>
              <IconSymbol
                ios_icon_name="calendar"
                android_material_icon_name="calendar-today"
                size={20}
                color={colors.text}
              />
            </Pressable>

            {showDatePicker && (
              <DateTimePicker
                value={dateFin || new Date()}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) {
                    setDateFin(selectedDate);
                  }
                }}
              />
            )}

            {/* Clear date button */}
            {dateFin && (
              <Pressable
                style={[styles.cancelButton, { backgroundColor: Colors.light.glass, marginTop: 0, marginBottom: 16 }]}
                onPress={() => setDateFin(null)}
              >
                <Text style={[styles.cancelButtonText, { color: colors.text }]}>
                  Effacer la date de fin
                </Text>
              </Pressable>
            )}

            {/* Cible (Target audience) */}
            <Text style={[styles.label, { color: colors.text }]}>
              Cible * (sélection multiple)
            </Text>
            <View style={styles.cibleContainer}>
              <View style={styles.cibleOptions}>
                {CIBLE_OPTIONS.map((cible) => (
                  <Pressable
                    key={cible}
                    style={[
                      styles.cibleOption,
                      { borderColor: Colors.light.border },
                      cibles.includes(cible) && styles.cibleOptionSelected,
                    ]}
                    onPress={() => toggleCible(cible)}
                  >
                    <Text
                      style={[
                        styles.cibleOptionText,
                        {
                          color: cibles.includes(cible)
                            ? Colors.light.primary
                            : colors.text,
                        },
                      ]}
                    >
                      {cible.charAt(0).toUpperCase() + cible.slice(1)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Submit button */}
            <Pressable
              style={[
                styles.submitButton,
                { backgroundColor: Colors.light.primary },
              ]}
              onPress={handleSubmit}
              disabled={saving}
            >
              {saving ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>Enregistrer les modifications</Text>
              )}
            </Pressable>

            {/* Cancel button */}
            <Pressable
              style={[
                styles.cancelButton,
                { backgroundColor: Colors.light.glass },
              ]}
              onPress={() => {
                console.log('❌ User tapped cancel button');
                router.back();
              }}
              disabled={saving}
            >
              <Text style={[styles.cancelButtonText, { color: colors.text }]}>
                Annuler
              </Text>
            </Pressable>
          </GlassView>
        </ScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

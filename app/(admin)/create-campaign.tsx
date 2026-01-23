
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassView } from 'expo-glass-effect';
import { IconSymbol } from '@/components/IconSymbol';
import { BackgroundWrapper } from '@/components/BackgroundWrapper';
import { Colors } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import { supabase } from '@/app/integrations/supabase/client';
import DateTimePicker from '@react-native-community/datetimepicker';

const CIBLE_OPTIONS = ['normale', 'bronze', 'argent', 'or'];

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
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  pickerButton: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: {
    fontSize: 16,
  },
  dateButton: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
  },
  typeOptions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  typeOption: {
    flex: 1,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 2,
  },
  typeOptionSelected: {
    borderColor: Colors.light.primary,
    backgroundColor: Colors.light.primary + '20',
  },
  typeOptionText: {
    fontSize: 16,
    fontWeight: '600',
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
});

export default function CreateCampaignScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [titre, setTitre] = useState('');
  const [type, setType] = useState<'Annonce' | 'Promotion'>('Annonce');
  const [description, setDescription] = useState('');
  const [cibles, setCibles] = useState<string[]>([]);
  const [dateDebut, setDateDebut] = useState(new Date());
  const [dateFin, setDateFin] = useState<Date | null>(null);
  const [showDateDebutPicker, setShowDateDebutPicker] = useState(false);
  const [showDateFinPicker, setShowDateFinPicker] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const toggleCible = (cible: string) => {
    console.log('🎯 User toggled cible:', cible);
    if (cibles.includes(cible)) {
      setCibles(cibles.filter(c => c !== cible));
    } else {
      setCibles([...cibles, cible]);
    }
  };

  const handleSubmit = async () => {
    console.log('📝 User tapped submit create campaign button');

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
      setLoading(true);
      
      // Format dates to YYYY-MM-DD for Supabase
      const formattedDateDebut = dateDebut.toISOString().split('T')[0];
      const formattedDateFin = dateFin ? dateFin.toISOString().split('T')[0] : null;
      
      // Join cibles array into comma-separated string
      const cibleString = cibles.join(',');

      console.log('📤 Creating campaign with data:', {
        title: titre.trim(),
        type,
        description: description.trim(),
        cible: cibleString,
        date_debut: formattedDateDebut,
        date_fin: formattedDateFin,
        actif: true,
      });

      const { data, error } = await supabase
        .from('campagnes')
        .insert([
          {
            title: titre.trim(),
            type,
            description: description.trim(),
            cible: cibleString,
            date_debut: formattedDateDebut,
            date_fin: formattedDateFin,
            actif: true,
          },
        ])
        .select();

      if (error) {
        console.error('❌ Error creating campaign:', error);
        Alert.alert('Erreur', `Impossible de créer la campagne: ${error.message}`);
        return;
      }

      console.log('✅ Campaign created successfully:', data);
      Alert.alert('Succès', 'Campagne créée avec succès !', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      console.error('❌ Error creating campaign:', error);
      Alert.alert('Erreur', 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BackgroundWrapper>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.title, { color: colors.text }]}>
            Nouvelle campagne
          </Text>

          <GlassView
            style={[styles.formCard, { backgroundColor: Colors.light.glass }]}
            intensity={80}
          >
            {/* Titre */}
            <Text style={[styles.label, { color: colors.text }]}>Titre *</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: colors.text,
                  backgroundColor: Colors.light.glass,
                  borderColor: Colors.light.border,
                },
              ]}
              placeholder="Ex: Promotion du mois"
              placeholderTextColor={colors.text + '60'}
              value={titre}
              onChangeText={setTitre}
            />

            {/* Type */}
            <Text style={[styles.label, { color: colors.text }]}>Type *</Text>
            <View style={styles.typeOptions}>
              <Pressable
                style={[
                  styles.typeOption,
                  { borderColor: Colors.light.border },
                  type === 'Annonce' && styles.typeOptionSelected,
                ]}
                onPress={() => {
                  console.log('🔄 User selected type: Annonce');
                  setType('Annonce');
                }}
              >
                <Text
                  style={[
                    styles.typeOptionText,
                    {
                      color:
                        type === 'Annonce' ? Colors.light.primary : colors.text,
                    },
                  ]}
                >
                  📢 Annonce
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.typeOption,
                  { borderColor: Colors.light.border },
                  type === 'Promotion' && styles.typeOptionSelected,
                ]}
                onPress={() => {
                  console.log('🔄 User selected type: Promotion');
                  setType('Promotion');
                }}
              >
                <Text
                  style={[
                    styles.typeOptionText,
                    {
                      color:
                        type === 'Promotion' ? Colors.light.primary : colors.text,
                    },
                  ]}
                >
                  🎁 Promotion
                </Text>
              </Pressable>
            </View>

            {/* Description (was Message) */}
            <Text style={[styles.label, { color: colors.text }]}>Description *</Text>
            <TextInput
              style={[
                styles.input,
                styles.textArea,
                {
                  color: colors.text,
                  backgroundColor: Colors.light.glass,
                  borderColor: Colors.light.border,
                },
              ]}
              placeholder="Décrivez votre campagne..."
              placeholderTextColor={colors.text + '60'}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
            />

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

            {/* Date début */}
            <Text style={[styles.label, { color: colors.text }]}>
              Date de début *
            </Text>
            <Pressable
              style={[
                styles.dateButton,
                {
                  backgroundColor: Colors.light.glass,
                  borderColor: Colors.light.border,
                },
              ]}
              onPress={() => {
                console.log('📅 User tapped date debut picker');
                setShowDateDebutPicker(true);
              }}
            >
              <Text style={[styles.dateText, { color: colors.text }]}>
                {formatDate(dateDebut)}
              </Text>
              <IconSymbol
                ios_icon_name="calendar"
                android_material_icon_name="calendar-today"
                size={20}
                color={colors.text}
              />
            </Pressable>

            {showDateDebutPicker && (
              <DateTimePicker
                value={dateDebut}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDateDebutPicker(false);
                  if (selectedDate) {
                    console.log('📅 User selected date debut:', selectedDate);
                    setDateDebut(selectedDate);
                  }
                }}
              />
            )}

            {/* Date fin */}
            <Text style={[styles.label, { color: colors.text }]}>
              Date de fin (optionnelle)
            </Text>
            <Pressable
              style={[
                styles.dateButton,
                {
                  backgroundColor: Colors.light.glass,
                  borderColor: Colors.light.border,
                },
              ]}
              onPress={() => {
                console.log('📅 User tapped date fin picker');
                setShowDateFinPicker(true);
              }}
            >
              <Text style={[styles.dateText, { color: colors.text }]}>
                {dateFin ? formatDate(dateFin) : 'Aucune date de fin'}
              </Text>
              <IconSymbol
                ios_icon_name="calendar"
                android_material_icon_name="calendar-today"
                size={20}
                color={colors.text}
              />
            </Pressable>

            {showDateFinPicker && (
              <DateTimePicker
                value={dateFin || new Date()}
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  setShowDateFinPicker(false);
                  if (selectedDate) {
                    console.log('📅 User selected date fin:', selectedDate);
                    setDateFin(selectedDate);
                  }
                }}
              />
            )}

            {dateFin && (
              <Pressable
                onPress={() => {
                  console.log('🗑️ User cleared date fin');
                  setDateFin(null);
                }}
                style={{ marginBottom: 16 }}
              >
                <Text style={{ color: Colors.light.primary, fontSize: 14 }}>
                  ✕ Supprimer la date de fin
                </Text>
              </Pressable>
            )}

            {/* Submit button */}
            <Pressable
              style={[
                styles.submitButton,
                { backgroundColor: Colors.light.primary },
              ]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>Créer la campagne</Text>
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
              disabled={loading}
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

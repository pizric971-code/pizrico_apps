
import { View, Text, StyleSheet, ScrollView, Pressable, Linking } from "react-native";
import React, { useState } from "react";
import { useTheme } from "@react-navigation/native";
import { GlassView } from "expo-glass-effect";
import { IconSymbol } from "@/components/IconSymbol";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Clipboard from 'expo-clipboard';

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  stepContainer: {
    marginBottom: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
  },
  stepContent: {
    padding: 16,
    paddingTop: 0,
  },
  stepDescription: {
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.8,
    marginBottom: 12,
  },
  codeBlock: {
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
  },
  codeText: {
    fontFamily: "monospace",
    fontSize: 13,
  },
  commandContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  copyButton: {
    padding: 8,
    borderRadius: 8,
  },
  warningBox: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  successBox: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#4CAF50",
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    marginLeft: 12,
  },
  linkButton: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bulletPoint: {
    flexDirection: "row",
    marginBottom: 8,
    paddingLeft: 16,
  },
  bulletText: {
    fontSize: 15,
    lineHeight: 22,
    opacity: 0.8,
    flex: 1,
  },
  checklistItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  checklistText: {
    fontSize: 15,
    marginLeft: 12,
    flex: 1,
  },
  timelineItem: {
    flexDirection: "row",
    marginBottom: 16,
    paddingLeft: 8,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
    marginRight: 12,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  timelineDescription: {
    fontSize: 14,
    opacity: 0.7,
    lineHeight: 20,
  },
});

export default function DeploymentScreen() {
  const { colors } = useTheme();
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const copyToClipboard = async (text: string, label: string) => {
    await Clipboard.setStringAsync(text);
    setCopiedCommand(label);
    setTimeout(() => setCopiedCommand(null), 2000);
  };

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  const CommandBlock = ({ command, label }: { command: string; label: string }) => (
    <View style={[styles.codeBlock, { backgroundColor: colors.card }]}>
      <View style={styles.commandContainer}>
        <Text style={[styles.codeText, { color: colors.text }]}>{command}</Text>
        <Pressable
          style={[styles.copyButton, { backgroundColor: colors.background }]}
          onPress={() => copyToClipboard(command, label)}
        >
          <IconSymbol
            name={copiedCommand === label ? "checkmark.circle.fill" : "doc.on.doc"}
            size={20}
            color={copiedCommand === label ? "#4CAF50" : colors.text}
          />
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.header, { color: colors.text }]}>
          🚀 Guide de Déploiement
        </Text>
        <Text style={[styles.subtitle, { color: colors.text }]}>
          Suivez ces étapes pour déployer votre application sur iOS et Android
        </Text>

        {/* Section 0: Vérification des prérequis */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            ✅ Vérification des Prérequis
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepContent}>
              <View style={styles.successBox}>
                <IconSymbol name="checkmark.circle.fill" size={24} color="#fff" />
                <Text style={[styles.warningText, { color: "#fff" }]}>
                  Excellent! Vous avez déjà vos comptes développeur iOS et Android. Vous êtes prêt pour les prochaines étapes!
                </Text>
              </View>

              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600", marginTop: 16 }]}>
                Checklist avant de commencer:
              </Text>

              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="checkmark.circle.fill" size={24} color="#4CAF50" />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Compte Apple Developer (99$/an) ✓
                </Text>
              </View>

              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="checkmark.circle.fill" size={24} color="#4CAF50" />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Compte Google Play Developer (25$ unique) ✓
                </Text>
              </View>

              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="circle" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Compte Expo (gratuit)
                </Text>
              </View>

              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="circle" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  EAS CLI installé
                </Text>
              </View>

              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="circle" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Bundle Identifier et Package Name configurés
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 1: Préparation */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            📋 1. Préparation
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>1</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Créer un compte Expo
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Si vous n&apos;avez pas encore de compte Expo, créez-en un gratuitement. C&apos;est nécessaire pour utiliser EAS Build.
              </Text>
              <Pressable
                style={[styles.linkButton, { backgroundColor: colors.card }]}
                onPress={() => openLink("https://expo.dev/signup")}
              >
                <Text style={[styles.linkText, { color: colors.primary }]}>
                  Créer un compte Expo
                </Text>
                <IconSymbol name="arrow.up.right" size={20} color={colors.primary} />
              </Pressable>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>2</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Installer EAS CLI
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                EAS (Expo Application Services) est l&apos;outil officiel pour builder et déployer vos applications. Installez-le globalement sur votre machine:
              </Text>
              <CommandBlock command="npm install -g eas-cli" label="install-eas" />
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Puis connectez-vous à votre compte Expo:
              </Text>
              <CommandBlock command="eas login" label="eas-login" />
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Vérifiez que vous êtes bien connecté:
              </Text>
              <CommandBlock command="eas whoami" label="eas-whoami" />
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>3</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Configurer votre projet
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Initialisez EAS dans votre projet (si ce n&apos;est pas déjà fait):
              </Text>
              <CommandBlock command="eas build:configure" label="eas-configure" />
              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="info.circle.fill" size={24} color="#2196F3" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  Votre fichier eas.json est déjà configuré! Cette commande n&apos;est nécessaire que si vous voulez modifier la configuration.
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 2: Configuration iOS */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            🍎 2. Configuration iOS
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: "#007AFF" }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>1</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Modifier le Bundle Identifier
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Dans app.json, changez le bundleIdentifier pour quelque chose d&apos;unique. Utilisez le format inverse du nom de domaine:
              </Text>
              <View style={[styles.codeBlock, { backgroundColor: colors.card }]}>
                <Text style={[styles.codeText, { color: colors.text }]}>
                  &quot;ios&quot;: {"{"}
                  {"\n"}  &quot;bundleIdentifier&quot;: &quot;com.votreentreprise.votreapp&quot;
                  {"\n"}{"}"}
                </Text>
              </View>
              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="exclamationmark.triangle.fill" size={24} color="#FF9800" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  <Text style={{ fontWeight: "bold" }}>Important:</Text> Actuellement configuré comme &quot;com.anonymous.Natively&quot;. Changez ceci pour votre propre identifiant unique! Une fois publié, vous ne pourrez plus le changer.
                </Text>
              </View>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Exemples de Bundle Identifiers:
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • com.monentreprise.monapp
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • com.prenomnom.nomapp
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • fr.monsite.application
                </Text>
              </View>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: "#007AFF" }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>2</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Créer l&apos;App dans App Store Connect
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Avant de builder, créez votre app dans App Store Connect:
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  1. Allez sur App Store Connect
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  2. Cliquez sur &quot;Mes Apps&quot; puis le bouton &quot;+&quot;
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  3. Sélectionnez &quot;Nouvelle app&quot;
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  4. Remplissez les informations (nom, langue, Bundle ID, SKU)
                </Text>
              </View>
              <Pressable
                style={[styles.linkButton, { backgroundColor: colors.card }]}
                onPress={() => openLink("https://appstoreconnect.apple.com")}
              >
                <Text style={[styles.linkText, { color: "#007AFF" }]}>
                  Ouvrir App Store Connect
                </Text>
                <IconSymbol name="arrow.up.right" size={20} color="#007AFF" />
              </Pressable>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: "#007AFF" }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>3</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Builder pour iOS
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Lancez le build de production pour iOS:
              </Text>
              <CommandBlock command="eas build --platform ios" label="build-ios" />
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                EAS va vous poser quelques questions. Pour une première soumission:
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Laissez EAS gérer automatiquement les certificats et profils de provisioning
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Le build prendra environ 10-20 minutes
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Vous recevrez un email quand le build sera terminé
                </Text>
              </View>
              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="info.circle.fill" size={24} color="#2196F3" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  Vous pouvez suivre la progression du build sur expo.dev ou avec la commande: eas build:list
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 3: Configuration Android */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            🤖 3. Configuration Android
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: "#3DDC84" }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>1</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Modifier le Package Name
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Dans app.json, changez le package pour quelque chose d&apos;unique (généralement identique au Bundle Identifier iOS):
              </Text>
              <View style={[styles.codeBlock, { backgroundColor: colors.card }]}>
                <Text style={[styles.codeText, { color: colors.text }]}>
                  &quot;android&quot;: {"{"}
                  {"\n"}  &quot;package&quot;: &quot;com.votreentreprise.votreapp&quot;
                  {"\n"}{"}"}
                </Text>
              </View>
              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="exclamationmark.triangle.fill" size={24} color="#FF9800" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  <Text style={{ fontWeight: "bold" }}>Important:</Text> Actuellement configuré comme &quot;com.anonymous.Natively&quot;. Changez ceci pour votre propre identifiant unique! Une fois publié, vous ne pourrez plus le changer.
                </Text>
              </View>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: "#3DDC84" }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>2</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Créer l&apos;App dans Google Play Console
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Créez votre application dans Google Play Console:
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  1. Allez sur Google Play Console
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  2. Cliquez sur &quot;Créer une application&quot;
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  3. Remplissez les informations de base
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  4. Complétez le questionnaire de contenu
                </Text>
              </View>
              <Pressable
                style={[styles.linkButton, { backgroundColor: colors.card }]}
                onPress={() => openLink("https://play.google.com/console")}
              >
                <Text style={[styles.linkText, { color: "#3DDC84" }]}>
                  Ouvrir Google Play Console
                </Text>
                <IconSymbol name="arrow.up.right" size={20} color="#3DDC84" />
              </Pressable>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: "#3DDC84" }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>3</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Builder pour Android
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Lancez le build de production pour Android:
              </Text>
              <CommandBlock command="eas build --platform android" label="build-android" />
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Pour builder les deux plateformes en même temps:
              </Text>
              <CommandBlock command="eas build --platform all" label="build-all" />
              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="lightbulb.fill" size={24} color="#FFC107" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  <Text style={{ fontWeight: "bold" }}>Astuce:</Text> Le build Android est généralement plus rapide que iOS (5-10 minutes vs 10-20 minutes).
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 4: Soumission */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            📤 4. Soumission aux Stores
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>1</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Préparer les assets du store
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Avant de soumettre, préparez tous les éléments nécessaires:
              </Text>
              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="photo" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Screenshots (5-10 par taille d&apos;écran)
                </Text>
              </View>
              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="app.badge" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Icône de l&apos;app (1024x1024px)
                </Text>
              </View>
              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="doc.text" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Description courte et longue
                </Text>
              </View>
              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="tag" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Mots-clés et catégorie
                </Text>
              </View>
              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="shield.checkmark" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Politique de confidentialité (URL obligatoire)
                </Text>
              </View>
              <View style={[styles.checklistItem, { backgroundColor: colors.card }]}>
                <IconSymbol name="envelope" size={24} color={colors.text} />
                <Text style={[styles.checklistText, { color: colors.text }]}>
                  Email de support
                </Text>
              </View>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>2</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Soumission automatique avec EAS
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Une fois vos builds terminés, soumettez-les automatiquement:
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600" }]}>
                Pour iOS:
              </Text>
              <CommandBlock command="eas submit --platform ios" label="submit-ios" />
              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600" }]}>
                Pour Android:
              </Text>
              <CommandBlock command="eas submit --platform android" label="submit-android" />
              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="info.circle.fill" size={24} color="#2196F3" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  Lors de la première soumission, EAS vous demandera vos identifiants App Store Connect / Google Play Console. Ces informations seront sauvegardées de manière sécurisée.
                </Text>
              </View>
            </View>
          </GlassView>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepHeader}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <Text style={[styles.stepNumberText, { color: "#fff" }]}>3</Text>
              </View>
              <Text style={[styles.stepTitle, { color: colors.text }]}>
                Compléter les informations dans les stores
              </Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Après la soumission automatique, complétez les informations dans chaque store:
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600", marginTop: 12 }]}>
                App Store Connect (iOS):
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Ajoutez les screenshots et vidéos de preview
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Remplissez la description et les mots-clés
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Configurez les prix et disponibilité
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Soumettez pour révision
                </Text>
              </View>
              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600", marginTop: 12 }]}>
                Google Play Console (Android):
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Complétez la fiche du store
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Ajoutez les assets graphiques
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Remplissez le questionnaire de contenu
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Lancez le déploiement en production
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 5: Délais et Révision */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            ⏱️ 5. Délais de Révision
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text }]}>
                Voici les délais typiques pour la révision de votre application:
              </Text>

              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, { backgroundColor: "#007AFF" }]} />
                <View style={styles.timelineContent}>
                  <Text style={[styles.timelineTitle, { color: colors.text }]}>
                    iOS App Store
                  </Text>
                  <Text style={[styles.timelineDescription, { color: colors.text }]}>
                    24-48 heures en moyenne. Peut aller jusqu&apos;à 5 jours pour une première soumission. Apple révise manuellement chaque app.
                  </Text>
                </View>
              </View>

              <View style={styles.timelineItem}>
                <View style={[styles.timelineDot, { backgroundColor: "#3DDC84" }]} />
                <View style={styles.timelineContent}>
                  <Text style={[styles.timelineTitle, { color: colors.text }]}>
                    Google Play Store
                  </Text>
                  <Text style={[styles.timelineDescription, { color: colors.text }]}>
                    Quelques heures à 3 jours. La première soumission peut prendre plus de temps. Révision principalement automatisée.
                  </Text>
                </View>
              </View>

              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="clock.fill" size={24} color="#FFC107" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  <Text style={{ fontWeight: "bold" }}>Conseil:</Text> Soumettez votre app en début de semaine pour une révision plus rapide. Évitez les vendredis et les périodes de fêtes.
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 6: Éviter les Rejets */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            ⚠️ 6. Éviter les Rejets Courants
          </Text>

          <GlassView style={styles.stepContainer} intensity={10}>
            <View style={styles.stepContent}>
              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600" }]}>
                Raisons courantes de rejet iOS:
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • App qui crash au lancement ou pendant l&apos;utilisation
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Fonctionnalités incomplètes ou non fonctionnelles
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Absence de politique de confidentialité
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Métadonnées trompeuses ou screenshots incorrects
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Contenu inapproprié ou violation des guidelines
                </Text>
              </View>

              <Text style={[styles.stepDescription, { color: colors.text, fontWeight: "600", marginTop: 16 }]}>
                Raisons courantes de rejet Android:
              </Text>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Permissions non justifiées
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Contenu copié ou spam
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Problèmes de sécurité ou malware
                </Text>
              </View>
              <View style={styles.bulletPoint}>
                <Text style={[styles.bulletText, { color: colors.text }]}>
                  • Violation des politiques de contenu
                </Text>
              </View>

              <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
                <IconSymbol name="checkmark.shield.fill" size={24} color="#4CAF50" />
                <Text style={[styles.warningText, { color: colors.text }]}>
                  <Text style={{ fontWeight: "bold" }}>Conseil:</Text> Testez minutieusement votre app avant de soumettre. Utilisez TestFlight (iOS) et les tests internes (Android) pour identifier les bugs.
                </Text>
              </View>
            </View>
          </GlassView>
        </View>

        {/* Section 7: Ressources */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            📚 7. Ressources Utiles
          </Text>

          <Pressable
            style={[styles.linkButton, { backgroundColor: colors.card }]}
            onPress={() => openLink("https://docs.expo.dev/build/introduction/")}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkText, { color: colors.primary }]}>
                Documentation EAS Build
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, marginBottom: 0 }]}>
                Guide complet pour builder votre app
              </Text>
            </View>
            <IconSymbol name="arrow.up.right" size={20} color={colors.primary} />
          </Pressable>

          <Pressable
            style={[styles.linkButton, { backgroundColor: colors.card }]}
            onPress={() => openLink("https://docs.expo.dev/submit/introduction/")}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkText, { color: colors.primary }]}>
                Documentation EAS Submit
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, marginBottom: 0 }]}>
                Guide pour soumettre aux app stores
              </Text>
            </View>
            <IconSymbol name="arrow.up.right" size={20} color={colors.primary} />
          </Pressable>

          <Pressable
            style={[styles.linkButton, { backgroundColor: colors.card }]}
            onPress={() => openLink("https://expo.dev")}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkText, { color: colors.primary }]}>
                Tableau de bord Expo
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, marginBottom: 0 }]}>
                Suivez vos builds en cours
              </Text>
            </View>
            <IconSymbol name="arrow.up.right" size={20} color={colors.primary} />
          </Pressable>

          <Pressable
            style={[styles.linkButton, { backgroundColor: colors.card }]}
            onPress={() => openLink("https://developer.apple.com/app-store/review/guidelines/")}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkText, { color: "#007AFF" }]}>
                Guidelines App Store
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, marginBottom: 0 }]}>
                Règles de révision Apple
              </Text>
            </View>
            <IconSymbol name="arrow.up.right" size={20} color="#007AFF" />
          </Pressable>

          <Pressable
            style={[styles.linkButton, { backgroundColor: colors.card }]}
            onPress={() => openLink("https://play.google.com/console/about/guides/releasewithconfidence/")}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.linkText, { color: "#3DDC84" }]}>
                Guidelines Google Play
              </Text>
              <Text style={[styles.stepDescription, { color: colors.text, marginBottom: 0 }]}>
                Politiques de contenu Google
              </Text>
            </View>
            <IconSymbol name="arrow.up.right" size={20} color="#3DDC84" />
          </Pressable>
        </View>

        <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
          <IconSymbol name="lightbulb.fill" size={24} color="#FFC107" />
          <Text style={[styles.warningText, { color: colors.text }]}>
            <Text style={{ fontWeight: "bold" }}>Conseil final:</Text> Commencez par un build de preview pour tester votre app avant de soumettre en production. Utilisez: eas build --profile preview --platform all
          </Text>
        </View>

        <View style={[styles.warningBox, { backgroundColor: colors.card }]}>
          <IconSymbol name="star.fill" size={24} color="#FFC107" />
          <Text style={[styles.warningText, { color: colors.text }]}>
            <Text style={{ fontWeight: "bold" }}>Prochaines étapes:</Text> Une fois votre app publiée, pensez à mettre en place EAS Update pour déployer des mises à jour instantanées sans passer par les stores!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

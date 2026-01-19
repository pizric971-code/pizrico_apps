
import { StyleSheet, ViewStyle, TextStyle } from 'react-native';

export const colors = {
  primary: '#D4A574',    // Marron clair/beige
  secondary: '#8B4513',  // Marron
  accent: '#FFD700',     // Jaune doré
  background: '#F5E6D3',  // Beige clair
  backgroundAlt: '#EDD9C0',  // Beige un peu plus foncé
  text: '#2C1810',       // Marron foncé pour le texte
  grey: '#A0826D',       // Gris-marron
  card: '#FFF8E7',       // Beige très clair pour les cartes
  
  // Couleurs joyeuses pour les boutons
  yellow: '#FFD700',     // Jaune
  red: '#E74C3C',        // Rouge
  green: '#27AE60',      // Vert
  brown: '#8B4513',      // Marron
};

export const buttonStyles = StyleSheet.create({
  instructionsButton: {
    backgroundColor: colors.yellow,
    alignSelf: 'center',
    width: '100%',
  },
  backButton: {
    backgroundColor: colors.brown,
    alignSelf: 'center',
    width: '100%',
  },
  menuButton: {
    backgroundColor: colors.red,
    alignSelf: 'center',
    width: '100%',
  },
  actionButton: {
    backgroundColor: colors.green,
    alignSelf: 'center',
    width: '100%',
  },
});

export const commonStyles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.background,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 800,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.text,
    marginBottom: 10
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
    lineHeight: 24,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.grey,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 8,
    width: '100%',
    boxShadow: '0px 2px 3px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  icon: {
    width: 60,
    height: 60,
    tintColor: colors.brown,
  },
});

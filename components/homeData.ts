
export const modalDemos = [
  {
    title: "Consulter le Menu",
    description: "Commande avant 18h = 10% de remise !",
    route: "/(tabs)/menu" as const,
    color: "#FF9500", // Orange
    icon: "restaurant" as const,
  },
  {
    title: "Mes Cartes de Fidélité",
    description: "Consultez vos cartes de fidélité",
    route: "loyalty-section" as const, // Special identifier for custom rendering
    color: "#ECD56F",
    icon: "card-giftcard" as const,
  },
  {
    title: "Mon Profil",
    description: "",
    route: "/(tabs)/profile" as const,
    color: "#CC5500", // Orange foncé
    icon: "person" as const,
  },
  {
    title: "Contact",
    description: "",
    route: "/(tabs)/contact" as const,
    color: "#DC2626", // Rouge
    icon: "phone" as const,
  },
  {
    title: "Déploiement",
    description: "Guide de déploiement de l'application",
    route: "/(tabs)/deployment" as const,
    color: "#3B82F6", // Bleu
    icon: "cloud-upload" as const,
  }
];

export type ModalDemo = typeof modalDemos[0];

export type Repair = {
  id: string;

  name: string;

  icon: string;

  price: number;

  from?: boolean; // affiche « À partir de » devant le prix
};

export type Service = {
  id: string;

  name: string;

  icon: string;

  price: number;
};

export type Model = {
  name: string;

  repairs: Repair[];

  services: Service[];
};

export type Brand = {
  name: string;

  models: Model[];
};

export type DeviceType = {
  type: "Smartphone" | "Tablette" | "Ordinateur" | "Console de jeu";

  brands: Brand[];
};

export const devices: DeviceType[] = [
  {
    type: "Smartphone",

    brands: [
      {
        name: "Apple",

        models: [
          {
            name: "iPhone 17 Air",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 139,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 165.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 139,
              },
              // { id: "back", name: "Façade arrière", icon: "/icons/back.png", price: 132.22 },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 87.78,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 11.11 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 17 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 139,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 98.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 65.56,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 17 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 139,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 98.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 65.56,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 17",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 109,
              },
              // { id: "battery", name: "Batterie", icon: "/icons/battery.png", price: 198.89 },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 139,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 109,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 109,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 122.22,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 65.56,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 16 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 122.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 122.22,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 16 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 122.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 122.22,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 16 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 98.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 16e",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 98.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 16",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 87.78,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 15 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 87.78,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 15 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 76.67,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 15 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 76.65,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.65,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 15",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.65,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 65.56,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.65,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 87.78,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 14 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 14 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 14 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 65.56,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 14",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 65.56,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 13 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 13 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 122.22,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 13 Mini",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 13",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 12 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 55,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 12 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 12 Mini",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 12",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 11 Pro Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 11 Pro",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 11",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone XR",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone XS Max",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone XS",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 38.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 38.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 27.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 27.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 38.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 21.11,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone X",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 21.11,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone SE 2022",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 27.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 27.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 38.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 21.11,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone SE 2020",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 38.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 38.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 27.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 27.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 38.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 21.11,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 8 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 38.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 38.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 27.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 27.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 38.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 21.11,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPhone 8",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 38.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 38.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 27.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 27.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 38.89,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 21.11,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              // { id: "sim", name: "Tiroir carte SIM", icon: "/icons/sim.png", price: 7 },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
      {
        name: "Samsung Galaxy S",

        models: [
          {
            name: "S26 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 287.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S26 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 221.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S26",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 210,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 122.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S25 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              // { id: "nappe", name: "Nappe de connexion", icon: "/icons/nappe.png", price: 22.22 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S25 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 287.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S25 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S25",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 187.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 65.56,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S25 Edge",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 354.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S24 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S24 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 310,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S24 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S24",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S23 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S23 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 287.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S23 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S23",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 165.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S22 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 254.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S22 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S22",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 176.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S21 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S21 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S21 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S21",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S20 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S20 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S20 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S20 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S20",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S10 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S10 E",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S10 Lite",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 187.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S10 5G",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 243.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 54.44,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 54.44,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S10",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S9 Plus",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "S9",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 122.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
        ],
      },
      {
        name: "Samsung Galaxy A",

        models: [
          {
            name: "Galaxy A80",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              // { id: "main-camera", name: "Appareil photo arrière", icon: "/icons/main-camera.png", price: 87.78 },
              // { id: "front-camera", name: "Appareil photo avant", icon: "/icons/front-camera.png", price: 87.78 },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A72",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A71",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A70",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A57",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              // { id: "back", name: "Façade arrière", icon: "/icons/back.png", price: 43.33 },
              // { id: "speaker", name: "Haut parleur", icon: "/icons/speaker.png", price: 43.33 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A56",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A55",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A54",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A53",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A52s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A52",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A51 5G",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A51",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A50s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              // { id: "main-camera", name: "Appareil photo arrière", icon: "/icons/main-camera.png", price: 43.33 },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              // { id: "connector", name: "Connecteur de charge", icon: "/icons/connector.png", price: 54.44 },
              // { id: "back", name: "Façade arrière", icon: "/icons/back.png", price: 54.44 },
              // { id: "speaker", name: "Haut parleur", icon: "/icons/speaker.png", price: 43.33 },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A50",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 132.22,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A42",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A41",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A40",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A37",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 143.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A36",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A35",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A34",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A33",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A32",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A31",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A30s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 54.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A30",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A26 5G",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A25 5G",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A24 5G",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 76.67,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A23",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A22",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A21s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A20e",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A20",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A17",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A16",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A15",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A14",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A13",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A12",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 54.44,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A11",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A10s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A10",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A07",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A06",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A05s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A05",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A04, A04s, A04en A04 Core",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A03, A03s, A03e",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A02, A02s",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A01, A01 Core",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Galaxy A11",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 43.33,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 43.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 43.33,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 43.33,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 43.33,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 43.33,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 43.33,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
        ],
      },

      {
        name: "Samsung Galaxy Z",

        models: [
          {
            name: "Fold 7",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 983.33,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 221.11,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Fold 6",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 983.33,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Fold 5",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 887.78,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Fold 4",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 832.22,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Fold 3",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 554.44,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 244.44,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Fold 2",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 365.56,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Fold",

            repairs: [
              {
                id: "screen",
                name: "Écran principal (pliant)",
                icon: "/icons/screen.png",
                price: 665.56,
              },
              {
                id: "screen-outer",
                name: "Écran extérieur",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "back",
                name: "Façade arrière",
                icon: "/icons/back.png",
                price: 198.89,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip 7 FE",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 443.33,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 143.33,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 143.33,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip 7",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 143.33,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip 6",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 432.22,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 132.22,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip 5",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 554.44,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 132.22,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip 4",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 498.89,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 132.22,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip 3",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 465.56,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 132.22,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 54.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
          {
            name: "Flip",

            repairs: [
              {
                id: "screen",
                name: "Façade avant",
                icon: "/icons/screen.png",
                price: 387.78,
              },
              {
                id: "back-top",
                name: "Façade arrière haute",
                icon: "/icons/back.png",
                price: 122.22,
              },
              {
                id: "back-bottom",
                name: "Façade arrière basse",
                icon: "/icons/back.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "main-camera",
                name: "Appareil photo arrière",
                icon: "/icons/main-camera.png",
                price: 87.78,
              },
              {
                id: "front-camera",
                name: "Appareil photo avant",
                icon: "/icons/front-camera.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "speaker",
                name: "Haut parleur",
                icon: "/icons/speaker.png",
                price: 54.44,
              },
              {
                id: "sim",
                name: "Tiroir carte SIM",
                icon: "/icons/sim.png",
                price: 11.11,
              },
              // { id: "other", name: "Autres pannes", icon: "/icons/other.png", price: 79.9 }
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
            ],
          },
        ],
      },

      {
        name: "Xiaomi",

        models: [
          {
            name: "Mi 13",

            repairs: [
              {
                id: "screen",

                name: "Façade avant",

                icon: "/icons/screen.png",

                price: 399.9,
              },

              {
                id: "battery",

                name: "Batterie",

                icon: "/icons/battery.png",

                price: 79.9,
              },
            ],

            services: [
              {
                id: "backup",

                name: "Sauvegarde données",

                icon: "/icons/backup.png",

                price: 19.9,
              },

              {
                id: "update",

                name: "Mise à jour système",

                icon: "/icons/update.png",

                price: 9.9,
              },
            ],
          },
        ],
      },

      {
        name: "OnePlus",

        models: [
          {
            name: "OnePlus 11",

            repairs: [
              {
                id: "screen",

                name: "Façade avant",

                icon: "/icons/screen.png",

                price: 399.9,
              },

              {
                id: "battery",

                name: "Batterie",

                icon: "/icons/battery.png",

                price: 79.9,
              },
            ],

            services: [
              {
                id: "backup",

                name: "Sauvegarde données",

                icon: "/icons/backup.png",

                price: 19.9,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    type: "Tablette",
    brands: [
      {
        name: "Apple",

        models: [
          {
            name: "iPad Pro 13 pouces (M5)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 888.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 221.11,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 11 pouces (M5)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 888.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 221.11,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 13 pouces (M4)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 944.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 221.11,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 200,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 11 pouces (M4)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 944.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 221.11,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 200,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 12.9 (6e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 277.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 165.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 12.9 (5e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 277.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 165.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 12.9 (4e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 277.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 165.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 12.9 (3e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 277.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 165.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 12.9 (2e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 12.9 (1re génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 11 (4e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 11 (3e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 11 (2e génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 11 (1re génération)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 132.22,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 10.5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Pro 9.7",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 110,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 13 pouces (M4)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 11 pouces (M4)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 254.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 13 pouces (M3)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 11 pouces (M3)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 254.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 13 pouces (M2)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 132.22,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 11 pouces (M2)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 254.44,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 210,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 4",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 210,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 3",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 210,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air 2",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad Air",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad (A16)",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 177.78,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 210,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 10",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 177.78,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 210,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 9",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 72.22,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 121.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 8",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 72.22,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 121.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 7",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 72.22,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 121.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 6",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 5",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 4",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 55.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 55.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 55.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 3",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 55.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 55.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 55.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad 2",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 55.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 55.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 55.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini (A17 Pro)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini 6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 198.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini 5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini 4",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 98.89,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 76.67,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini 3",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 55.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini 2",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 55.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "iPad mini",

            repairs: [
              {
                id: "glass",
                name: "Vitre tactile",
                icon: "/icons/screen.png",
                price: 65.56,
              },
              {
                id: "screen",
                name: "Écran LCD",
                icon: "/icons/screen.png",
                price: 76.67,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 55.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
      {
        name: "Samsung",

        models: [
          {
            name: "Galaxy Tab S12 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S12 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S11 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S10 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 365.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 110,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S10 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S10 FE Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S10 FE",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S10 Lite",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S9 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 365.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 110,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S9 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S9",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 287.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S9 FE Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S9 FE",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S8 Ultra",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 365.56,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 110,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 143.33,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S8 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S8",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S7 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 110,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S7 FE",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S7",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 87.78,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S6 Lite",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 287.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 98.89,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S5e",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 221.11,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 98.89,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S4",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S3",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab S2",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 110,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 76.67,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 54.44,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A11 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A9 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A9",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A8 10.5 (2021)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A7 Lite",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A7 10.4 (2020)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A 8.0 (2019)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A 10.1 (2019)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A 10.5 (2018)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A 10.1 (2016)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A 9.7 (2015)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab A 8.0 (2017)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab E 9.6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 87.78,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab 4 10.1",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab 3 10.1",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab Active5 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab Active5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab Active4 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Galaxy Tab Active3",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 87.78,
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 65.56,
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
      {
        name: "Lenovo",

        models: [
          {
            name: "Tab P12",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab P11 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab P11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab M11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab M10 Plus",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab M10",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab M9",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab M8",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Tab M7",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Yoga Tab 13",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Yoga Tab 11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
      {
        name: "Xiaomi",

        models: [
          {
            name: "Pad 8 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 8",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 7 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 7",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 6S Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 5 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Redmi Pad 2 Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Redmi Pad 2",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Redmi Pad Pro",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Redmi Pad SE 8.7",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Redmi Pad SE",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Redmi Pad",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
      {
        name: "Huawei",

        models: [
          {
            name: "MatePad Pro 11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MatePad 11.5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MatePad 11",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MatePad 10.4",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MatePad T10s",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MatePad T10",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MatePad T8",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MediaPad M6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MediaPad M5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MediaPad T5 10",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "MediaPad T3 10",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
      {
        name: "Honor",

        models: [
          {
            name: "Pad 9",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad 8",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad X9",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad X8a",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
          {
            name: "Pad X8",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 0, // 0 = affiché « Sur devis »
              },
              {
                id: "connector",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "backup",
                name: "Sauvegarde données",
                icon: "/icons/backup.png",
                price: 22.22,
              },
              {
                id: "transfer",
                name: "Transfert de données",
                icon: "/icons/transfer.png",
                price: 22.22,
              },
              {
                id: "clean",
                name: "Nettoyage complet",
                icon: "/icons/clean.png",
                price: 22.22,
              },
              {
                id: "settings",
                name: "Paramètrage appareil",
                icon: "/icons/settings.png",
                price: 22.22,
              },
              // { id: "sim-settings", name: "Paramètrage e-SIM", icon: "/icons/sim-settings.png", price: 22.22 },
              {
                id: "cloud",
                name: "Sauvegarde cloud",
                icon: "/icons/cloud.png",
                price: 22.22,
              },
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 22.22,
              },
              // { id: "location", name: "Dégéolocalisation", icon: "/icons/location.png", price: 22.22 },
              {
                id: "reset",
                name: "Réinitialisation",
                icon: "/icons/reset.png",
                price: 22.22,
              },
              // { id: "unlock", name: "Déblocage d'appareil", icon: "/icons/unlock.png", price: 50.9 }
            ],
          },
        ],
      },
    ],
  },

  {
    type: "Ordinateur",

    brands: [
      {
        name: "Apple",

        models: [
          {
            name: "MacBook Air 11 pouces (A1370, A1465)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 177.78,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 13 pouces 2010-2017 (A1369, A1466)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 187.78,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 13 pouces 2018-2020 Intel (A1932, A2179)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 254.44,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 13 pouces M1 (A2337)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 13 pouces M2 (A2681)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 365.56,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 13 pouces M3 (A3113)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 387.78,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 13 pouces M4 et plus récent",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Air 15 pouces",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 443.33,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 13 pouces avant 2016",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 13 pouces 2016-2017 (A1706, A1708)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 13 pouces 2018-2020 (A1989, A2159, A2251, A2289)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 13 pouces M1 et M2 (A2338)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 332.22,
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 14 pouces",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 15 pouces",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Pro 16 pouces",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook 12 pouces (A1534)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "MacBook Neo",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 0, // 0 = affiché « Sur devis »
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
        ],
      },

      {
        name: "Dell",

        models: [
          {
            name: "XPS 13",

            repairs: [
              {
                id: "screen",

                name: "Écran",

                icon: "/icons/screen.png",

                price: 299.9,
              },

              {
                id: "battery",

                name: "Batterie",

                icon: "/icons/battery.png",

                price: 79.9,
              },
            ],

            services: [
              {
                id: "update",

                name: "Mise à jour système",

                icon: "/icons/update.png",

                price: 9.9,
              },
            ],
          },
          {
            name: "Inspiron 15 (5567, 5568, 5570)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. WDX0R)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Vostro 5468 / 5568",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. WDX0R)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Latitude 3490 / 3590",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. WDX0R)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Latitude 5480 / 5490 / 5590",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. GJKNX)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Latitude 7480 / 7490",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. F3YGT)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
        ],
      },

      {
        name: "HP",

        models: [
          {
            name: "Pavilion",

            repairs: [
              {
                id: "screen",

                name: "Écran",

                icon: "/icons/screen.png",

                price: 279.9,
              },
            ],

            services: [
              {
                id: "update",

                name: "Mise à jour système",

                icon: "/icons/update.png",

                price: 9.9,
              },
            ],
          },
          {
            name: "15-ay / 15-ba",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. HS04)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "15-bs / 15-bw",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. JC04)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "15-da / 15-db",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. HT03XL)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "14-cf / 14-cm",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. HT03XL)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "17-by",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. HT03XL)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "250 G4 / G5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. HS04)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "250 G6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. JC04)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "250 G7",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. HT03XL)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "ProBook 450 G3",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. RI04)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "EliteBook 840 G3",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. CS03XL)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "EliteBook 840 G5 / G6",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. SS03XL)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
        ],
      },

      {
        name: "Lenovo",

        models: [
          {
            name: "IdeaPad 3",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "V130",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. L17M2PB3)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "ThinkPad L480 / L490",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. L17C3P52)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "ThinkPad L14 / L15 (G1, G2)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. L17C3P52)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "ThinkPad T480s",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. L17L3P71)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "ThinkPad T490 / T14 (G1, G2)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. L18C3P71)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
        ],
      },

      {
        name: "Asus",

        models: [
          {
            name: "VivoBook 15",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "R540",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. A31N1519)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "X555",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. C21N1347)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "TUF Gaming FX503 / FX705",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. B41N1711)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
        ],
      },

      {
        name: "Acer",

        models: [
          {
            name: "Aspire 3 (A315)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. AP16M5J)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Aspire 5",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Aspire E15 (E5-531, E5-571)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie (réf. AL14A32)",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
          {
            name: "Nitro 5 (AN515)",

            repairs: [
              {
                id: "screen",
                name: "Écran",
                icon: "/icons/screen.png",
                price: 76.67,
                from: true, // « à partir de » 69 € payés
              },
              {
                id: "battery",
                name: "Batterie",
                icon: "/icons/battery.png",
                price: 65.56,
                from: true, // « à partir de » 59 € payés
              },
            ],

            services: [
              {
                id: "update",
                name: "Mise à jour système",
                icon: "/icons/update.png",
                price: 9.9,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    type: "Console de jeu",

    brands: [
      {
        name: "Play Station",

        models: [
          {
            name: "PS5",

            repairs: [
              {
                id: "connector-hdmi",
                name: "Connecteur HDMI",
                icon: "/icons/connector.png",
                price: 70,
              },
              {
                id: "connector-usb",
                name: "Connecteur USB",
                icon: "/icons/connector.png",
                price: 70,
              },
              {
                id: "connector-usb-c",
                name: "Connecteur USB-C",
                icon: "/icons/connector.png",
                price: 70,
              },
              {
                id: "prise-jack",
                name: "Prise Jack",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "connector-charge",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 122.22,
              },
              {
                id: "block-alimetation",
                name: "Bloc d'Alimentation",
                icon: "/icons/connector.png",
                price: 165.56,
                from: true, // « à partir de » 149 € payés
              },
              {
                id: "ventilateur",
                name: "Ventilateur",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "lecteur",
                name: "Lecteur de disque",
                icon: "/icons/connector.png",
                price: 132.22,
              },
              {
                id: "patte-thermique",
                name: "Patte Thermique",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "carte-mere",
                name: "Réparation carte mère",
                icon: "/icons/repair.png",
                price: 110,
                from: true, // « à partir de » 99 € payés
              },
            ],
            services: [],
          },

          {
            name: "PS4",

            repairs: [
              {
                id: "connector-hdmi",
                name: "Connecteur HDMI",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "connector-usb",
                name: "Connecteur USB",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "connector-usb-c",
                name: "Connecteur USB-C",
                icon: "/icons/connector.png",
                price: 87.78,
              },
              {
                id: "connector-charge",
                name: "Connecteur de charge",
                icon: "/icons/connector.png",
                price: 122.22,
              },
              {
                id: "block-alimetation",
                name: "Bloc d'Alimentation",
                icon: "/icons/connector.png",
                price: 98.89,
              },
              {
                id: "ventilateur",
                name: "Ventilateur",
                icon: "/icons/connector.png",
                price: 76.67,
              },
              {
                id: "lecteur",
                name: "Lecteur de disque",
                icon: "/icons/connector.png",
                price: 132.22,
              },
              {
                id: "patte-thermique",
                name: "Patte Thermique",
                icon: "/icons/connector.png",
                price: 65.56,
              },
              {
                id: "carte-mere",
                name: "Réparation carte mère",
                icon: "/icons/repair.png",
                price: 110,
                from: true, // « à partir de » 99 € payés
              },
            ],
            services: [],
          },
        ],
      },
    ],
  },
];

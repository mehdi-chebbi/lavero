/**
 * COFFEE SHOP CONFIGURATION FILE
 * 
 * 📝 EDIT THIS FILE ONLY to customize the website for a new coffee shop!
 * 
 * Everything below can be customized:
 * - Shop name, tagline, description
 * - Menu items and categories
 * - Locations and contact info
 * - Colors and styling
 * - Images
 * - Social media links
 */

export const shopConfig = {
  // ============================================
  // BASIC INFO
  // ============================================
  name: "La Vero",
  tagline: "Depuis 2025",
  description: "La Vero est un restaurant café branché situé à L'Aouina, vous invite à découvrir une cuisine gastronomique. Une ambiance moderne et chaleureuse pour des moments inoubliables.",
  secondaryDescription: "Nous vous proposons une cuisine exotique dans un cadre agréable et chaleureux. Vous êtes tous les bienvenus ! Venez savourer nos plats préparés avec passion et créativité.",
  
  // Arabic slogan (optional - delete if not needed)
  arabicSlogan: "",

  // ============================================
  // SEO & METADATA
  // ============================================
  seo: {
    title: "La Vero | Café Restaurant Lounge à L'Aouina",
    description: "Bienvenue à La Vero - Restaurant café branché à L'Aouina. Cuisine gastronomique exotique dans un cadre chaleureux. Depuis 2025.",
    url: "https://la-vero.tn",
  },

  // ============================================
  // LOCATIONS
  // ============================================
  locations: [
    {
      name: "L'Aouina",
      address: "Résidence Les Émeraude, Côté Casa Déco, L'Aouina, Tunis, Tunisie",
      phone: "28 617 570",
      coordinates: "36.858028, 10.256306", // 36°51'32.9"N 10°15'22.7"E
    },
  ],

  // ============================================
  // CONTACT INFO
  // ============================================
  contact: {
    email: "", // Optional
    whatsapp: "+21628617570", // Optional: WhatsApp number with country code
    instagram: "la_vero_restolounge_laouina", // Optional: Instagram handle (without @ if included in URL)
    facebook: "https://www.facebook.com/LaVeroLounge", // Optional: Facebook page URL
    tiktok: "", // Optional: TikTok handle
  },

  // ============================================
  // OPENING HOURS (optional)
  // ============================================
  openingHours: {
    enabled: false, // Set to true to show opening hours section
    hours: [
      { days: "Lundi - Vendredi", hours: "7:00 - 23:00" },
      { days: "Samedi - Dimanche", hours: "8:00 - 00:00" },
    ],
  },

  // ============================================
  // MENU ITEMS
  // ============================================
  // Categories: these will be used for filter buttons
  // You can add/remove categories as needed
  menuCategories: [
    { id: "all", label: "Tout" },
    { id: "brunch", label: "Morning Brunch" },
    { id: "pates", label: "Pâtes" },
    { id: "salades", label: "Salades" },
    { id: "cafes-chauds", label: "Cafés Chauds" },
    { id: "nespresso", label: "Nespresso" },
    { id: "affogato", label: "Affogato" },
    { id: "thes", label: "Thés" },
    { id: "chocolat", label: "Chocolat" },
    { id: "soft-drinks", label: "Soft Drinks" },
    { id: "frappuccino", label: "Frappuccino" },
    { id: "iced-coffee", label: "Iced Coffee" },
  ],

  // Menu items - add as many as you want
  menuItems: [
    // ─── MORNING BRUNCH ───
    { name: "Express", description: "Petit déjeuner express", price: "8.5 DT", category: "brunch" },
    { name: "Tounus", description: "Brunch à la tunisienne", price: "14 DT", category: "brunch" },
    { name: "Parisien", description: "Classique brunch parisien", price: "20 DT", category: "brunch" },
    { name: "Américain", description: "Style américain complet", price: "18 DT", category: "brunch" },
    { name: "Healthy", description: "Brunch sain et équilibré", price: "18 DT", category: "brunch" },

    // ─── PÂTES ───
    { name: "Pâte au poulet champignons", description: "Pâtes avec poulet et champignons frais", price: "26 DT", category: "pates" },
    { name: "Pâtes pesto et chevrettes", description: "Pesto maison et crevettes", price: "35 DT", category: "pates" },
    { name: "Penne puttanesca", description: "Sauce italienne classique", price: "25 DT", category: "pates" },
    { name: "Penne au saumon fumé", description: "Avec saumon fumé", price: "35 DT", category: "pates" },
    { name: "La Bolo", description: "Bolognaise traditionnelle", price: "28 DT", category: "pates" },
    { name: "Bianca", description: "Sauce blanche crémeuse", price: "26 DT", category: "pates" },
    { name: "Lasagnes", description: "Lasagnes maison", price: "25 DT", category: "pates" },
    { name: "Penne à l'arrabiata", description: "Sauce piquante", price: "25 DT", category: "pates" },
    { name: "Risotto fruits de mer", description: "Risotto avec fruits de mer", price: "35 DT", category: "pates" },
    { name: "Spaghetti fruits de mer", description: "Spaghetti aux fruits de mer", price: "35 DT", category: "pates" },

    // ─── SALADES ───
    { name: "Gourmand", description: "Salade gourmande du chef", price: "15 DT", category: "salades" },
    { name: "Crispy Chicken César", description: "Poulet croustillant, sauce césar", price: "18 DT", category: "salades" },
    { name: "New York", description: "Style new-yorkais", price: "15 DT", category: "salades" },
    { name: "La Vero", description: "Spécialité de la maison", price: "30 DT", category: "salades" },
    { name: "Salade Burrata", description: "Burrata fraîche", price: "Sur demande", category: "salades" },

    // ─── CAFÉS CHAUDS ───
    { name: "Espresso", description: "Café espresso pur", price: "4.5 DT", category: "cafes-chauds" },
    { name: "Capucin", description: "Café avec mousse de lait", price: "5 DT", category: "cafes-chauds" },
    { name: "Américain", description: "Café allongé", price: "5.5 DT", category: "cafes-chauds" },
    { name: "Café Latté", description: "Café avec lait chaud", price: "5.5 DT", category: "cafes-chauds" },
    { name: "Café Turc", description: "Café turc traditionnel", price: "6 DT", category: "cafes-chauds" },
    { name: "Cappuccino", description: "Cappuccino italien", price: "10 DT", category: "cafes-chauds" },

    // ─── NESPRESSO ───
    { name: "Espresso", description: "Espresso Nespresso", price: "7 DT", category: "nespresso" },
    { name: "Macchiato", description: "Macchiato Nespresso", price: "8 DT", category: "nespresso" },
    { name: "Café Latté", description: "Latte Nespresso", price: "9 DT", category: "nespresso" },
    { name: "Cappuccino", description: "Cappuccino Nespresso", price: "12 DT", category: "nespresso" },

    // ─── AFFOGATO ───
    { name: "Affogato Vanille", description: "Glace vanille avec café", price: "10 DT", category: "affogato" },
    { name: "Affogato Café", description: "Café sur glace", price: "10 DT", category: "affogato" },
    { name: "Affogato Noisette", description: "Glace noisette avec café", price: "10 DT", category: "affogato" },
    { name: "Affogato Chocolat", description: "Glace chocolat avec café", price: "10 DT", category: "affogato" },

    // ─── THÉS ───
    { name: "Thé marocain", description: "Thé vert à la menthe", price: "4.5 DT", category: "thes" },
    { name: "Thé aux amandes", description: "Thé avec amandes", price: "10 DT", category: "thes" },
    { name: "Thé aux pignons", description: "Thé avec pignons de pin", price: "12 DT", category: "thes" },
    { name: "Thé à la menthe XL", description: "Grand thé à la menthe", price: "7 DT", category: "thes" },
    { name: "Thé baklawa", description: "Thé accompagné de baklawa", price: "12 DT", category: "thes" },
    { name: "Thé healthy", description: "Thé naturel et sain", price: "7 DT", category: "thes" },

    // ─── CHOCOLAT ───
    { name: "Chocolat chaud fruits secs", description: "Chocolat avec fruits secs", price: "14 DT", category: "chocolat" },
    { name: "Chocolat Framboise", description: "Chocolat à la framboise", price: "14 DT", category: "chocolat" },
    { name: "Chocolat orange", description: "Chocolat à l'orange", price: "14 DT", category: "chocolat" },
    { name: "Chocolat Spéculoos", description: "Chocolat spéculoos", price: "14 DT", category: "chocolat" },
    { name: "Chocolat chaud", description: "Chocolat chaud classique", price: "12 DT", category: "chocolat" },

    // ─── SOFT DRINKS ───
    { name: "Soda", description: "Soda rafraîchissant", price: "5 DT", category: "soft-drinks" },
    { name: "Eau minérale plate 1L", description: "Eau minérale 1 litre", price: "5 DT", category: "soft-drinks" },
    { name: "Eau minérale 0.5L", description: "Eau minérale 50 cl", price: "2.5 DT", category: "soft-drinks" },
    { name: "Boissons énergétiques", description: "Boisson énergétique", price: "12 DT", category: "soft-drinks" },

    // ─── FRAPPUCCINO ───
    { name: "Frappuccino Nutella", description: "Glace café avec Nutella", price: "14 DT", category: "frappuccino" },
    { name: "Frappuccino Noisette", description: "Glace café noisette", price: "14 DT", category: "frappuccino" },
    { name: "Frappuccino Caramel", description: "Glace café caramel", price: "14 DT", category: "frappuccino" },
    { name: "Frappuccino Twix", description: "Glace café Twix", price: "14 DT", category: "frappuccino" },
    { name: "Frappuccino Oréo", description: "Glace café Oreo", price: "15 DT", category: "frappuccino" },
    { name: "Frappuccino Honeycomb", description: "Glace café miel", price: "15 DT", category: "frappuccino" },
    { name: "Frappuccino Moka", description: "Glace café moka", price: "15 DT", category: "frappuccino" },
    { name: "Frappuccino Caramel Delight", description: "Glace caramel délicieux", price: "15 DT", category: "frappuccino" },
    { name: "Frappuccino Brownie", description: "Glace café brownie", price: "14 DT", category: "frappuccino" },

    // ─── ICED COFFEE ───
    { name: "The Red", description: "Café glacé spécial", price: "14 DT", category: "iced-coffee" },
    { name: "The Pot Redberry", description: "Café glacé fruits rouges", price: "14 DT", category: "iced-coffee" },
    { name: "Lotus Caramel", description: "Café glacé Lotus caramel", price: "14 DT", category: "iced-coffee" },
  ],

  // ============================================
  // IMAGES
  // ============================================
  images: {
    // Main logo (shown in header and favicon)
    logo: "https://i.ibb.co/Jwy7xSGP/550903342-825019353213075-3197217868669213559-n.jpg",

    // Hero section background image
    hero: "https://i.ibb.co/99gd4kPQ/608821449-901981245516885-6187780618912838796-n.jpg",

    // About section images (shown in the grid)
    about: {
      1: "https://i.ibb.co/RGwWStcD/651148619-959442566437419-6075160748736800310-n.jpg",
      2: "https://i.ibb.co/6RRNcbY1/649511262-956248070090202-4445602740657794310-n.jpg",
      3: "https://i.ibb.co/LzjDcyfF/522401202-774568948258116-5641157885034904548-n.jpg",
    },
  },

  // ============================================
  // COLORS & STYLING
  // ============================================
  // You can completely change the look by adjusting these colors
  colors: {
    // Primary color (used for highlights, buttons, active states)
    primary: "#d4a373",
    // Secondary primary color (gradients, accents)
    primarySecondary: "#c8955a",
    // Background color
    background: "#080604",
    // Text color
    text: "#f0e6d3",
    // Muted text color
    textMuted: "rgba(240,230,211,0.7)",
    // Border color
    border: "rgba(200,149,90,0.15)",
  },

  // ============================================
  // UI SETTINGS
  // ============================================
  ui: {
    // Default menu category to show on page load
    defaultMenuCategory: "brunch",

    // Show/hide sections
    showAboutSection: true,
    showMenuSection: true,
    showLocationsSection: true,
    showContactSection: true,
    showQuoteSection: false,
    showTickerStrip: true,

    // Ticker strip text (scrolling text)
    tickerText: "Café Restaurant Lounge · Cuisine Gastronomique · L'Aouina · Depuis 2025 ·",
  },

  // ============================================
  // ADVANCED (optional customization)
  // ============================================
  // Rotating ring text in hero section
  heroRingText: "LA VERO · CAFÉ RESTAURANT LOUNGE · L'AOUINA · DEPUIS 2025 · ",

  // Footer text (if you want to add a footer)
  footer: {
    enabled: false,
    text: "© 2025 La Vero. All rights reserved.",
  },
};

// Type definitions for TypeScript
export type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: string;
};

export type Location = {
  name: string;
  address: string;
  phone: string;
  coordinates?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
};

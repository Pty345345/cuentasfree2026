import React, { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type Language = "es" | "en";

type TranslationEntry = {
  es: string;
  en: string;
};

interface Translations {
  [key: string]: TranslationEntry;
}

const translations: Translations = {
  // Header
  home: { es: "Inicio", en: "Home" },
  services: { es: "Servicios de Instagram", en: "Instagram Services" },
  giveaways: { es: "Contenido Privado", en: "Private Content" },
  community: { es: "Comunidad", en: "Community" },

  // New Year Message
  newYearTitle: { es: "Feliz Año Nuevo 2026", en: "Happy New Year 2026" },
  newYearMessage: {
    es: "Les deseamos un próspero año nuevo lleno de éxitos",
    en: "We wish you a prosperous new year full of success",
  },

  // Hero
  heroTitle: { es: "Servicios Digitales Premium", en: "Premium Digital Services" },
  heroSubtitle: { es: "Crece en Instagram de forma segura con garantía de por vida", en: "Grow on Instagram safely with lifetime guarantee" },
  lifetimeGuarantee: { es: "Garantía de Por Vida", en: "Lifetime Guarantee" },
  viewServices: { es: "Ver Servicios", en: "View Services" },
  joinCommunity: { es: "Comunidad", en: "Community" },

  // Services Page
  servicesTitle: { es: "Nuestros Servicios", en: "Our Services" },
  servicesSubtitle: { es: "Elige el servicio que necesitas", en: "Choose the service you need" },
  viewPrices: { es: "Ver precios", en: "View prices" },

  // Home page (Index)
  updatedLabel: { es: "Actualizado", en: "Updated" },
  recentChanges: { es: "Cambios recientes", en: "Recent changes" },
  novelty: { es: "Novedad", en: "New" },
  webImprovements: { es: "Mejora web 1.6", en: "Web improvements 1.6" },
  newPrivateContent: { es: "Nuevo contenido privado", en: "New private content" },
  statsCustomers: { es: "Clientes", en: "Customers" },
  statsOrders: { es: "Pedidos", en: "Orders" },
  statsSatisfaction: { es: "Satisfacción", en: "Satisfaction" },
  statsSupport: { es: "Soporte", en: "Support" },
  featureDeliveryMinutes: { es: "Entrega en minutos", en: "Delivery in minutes" },
  featureSupport247: { es: "Soporte 24/7", en: "24/7 Support" },
  featureBinancePayment: { es: "Pago con Binance", en: "Binance payment" },
  bestSellers: { es: "Más vendidos", en: "Best sellers" },
  popularServicesHeading: { es: "Servicios Populares", en: "Popular Services" },
  popularServicesSub: {
    es: "Entrega rápida, calidad estable y precios desde $1 USD.",
    en: "Fast delivery, consistent quality, starting from $1 USD.",
  },
  viewAllServices: { es: "Ver todos los servicios", en: "View all services" },
  trustLine: {
    es: "Soporte 24/7 · Entrega en minutos · Pagos seguros",
    en: "24/7 support · Minutes delivery · Secure payments",
  },
  partnersHeading: { es: "Socios con los que trabajamos", en: "Partners we work with" },
  partnersSub: {
    es: "Plataformas y métodos que usamos a diario.",
    en: "Platforms and methods we use every day.",
  },
  ctaBadgeCommunity: { es: "Comunidad", en: "Community" },
  ctaHeading: {
    es: "¿Listo para ser parte de nuestra familia?",
    en: "Ready to join our family?",
  },
  ctaSub: {
    es: "Únete a nuestra comunidad y recibe soporte rápido cuando lo necesites.",
    en: "Join our community and get fast support whenever you need it.",
  },
  contactTelegram: { es: "Contactar por Telegram", en: "Contact on Telegram" },
  ctaBenefits: {
    es: "Respuestas rápidas · Ofertas y avisos · Comunidad activa",
    en: "Fast replies · Deals & updates · Active community",
  },

  // Services page UI
  bestPricesBadge: {
    es: "Los Mejores Precios del Mercado",
    en: "Best Market Prices",
  },
  instagramServicesTitle: { es: "Servicios de Instagram", en: "Instagram Services" },
  chooseServiceTitle: { es: "Elige tu Servicio", en: "Choose Your Service" },
  filterAll: { es: "Todos", en: "All" },
  filterViews: { es: "Vistas", en: "Views" },
  fromPrice: { es: "Desde", en: "From" },

  // Services catalog
  bestSeller: { es: "Más vendido", en: "Best seller" },
  popular: { es: "Popular", en: "Popular" },
  premium: { es: "Premium", en: "Premium" },

  followers: { es: "Seguidores", en: "Followers" },
  followersDesc: { es: "Aumenta tus seguidores reales", en: "Increase your real followers" },
  likes: { es: "Likes", en: "Likes" },
  likesDesc: { es: "Más likes para tus publicaciones", en: "More likes for your posts" },
  comments: { es: "Comentarios", en: "Comments" },
  commentsDesc: { es: "Comentarios personalizados", en: "Custom comments" },
  reposts: { es: "Reposts", en: "Reposts" },
  repostsDesc: { es: "Impulsa el alcance de tu post", en: "Boost your post reach" },
  shares: { es: "Compartidos", en: "Shares" },
  sharesDesc: { es: "Más compartidos para viralizar", en: "More shares to go viral" },
  storyViews: { es: "Vistas de historia", en: "Story views" },
  storyViewsDesc: { es: "Más vistas en tus historias", en: "More views on your stories" },
  storyLikes: { es: "Likes en historia", en: "Story likes" },
  storyLikesDesc: { es: "Más likes en tus historias", en: "More likes on your stories" },
  reelViews: { es: "Vistas de Reel", en: "Reel views" },
  reelViewsDesc: { es: "Más vistas para tus Reels", en: "More views for your Reels" },
  saves: { es: "Guardados", en: "Saves" },
  savesDesc: { es: "Más guardados para posicionar", en: "More saves to rank" },
  liveViews: { es: "Vistas en vivo", en: "Live views" },
  liveViewsDesc: { es: "Aumenta la audiencia de tus lives", en: "Increase your live audience" },

  testimonialsTitle: { es: "Testimonios", en: "Testimonials" },

  // Community page
  communityTitle: { es: "Comunidad", en: "Community" },
  communitySubtitle: { es: "Únete a nuestros canales de Telegram", en: "Join our Telegram channels" },
  linksUpdated: { es: "Links actualizados", en: "Links updated" },
  join: { es: "Unirse", en: "Join" },
  linkAvailable: { es: "Link disponible (activo)", en: "Link available (active)" },

  mainChannel: { es: "Canal principal", en: "Main channel" },
  offersAndBins: { es: "Ofertas, bins y actualizaciones", en: "Offers, bins and updates" },
  freeAccounts: { es: "Cuentas free", en: "Free accounts" },
  freeContent: { es: "Contenido gratuito y novedades", en: "Free content and updates" },

  // Giveaways / Private content page
  giveawaysBadge: { es: "Contenido Exclusivo", en: "Exclusive Content" },
  giveawaysTitle: { es: "Contenido Privado", en: "Private Content" },
  giveawaysHint: { es: "Haz click en cualquier tarjeta para ver los detalles", en: "Click any card to view details" },
  giveawaysJoinTelegram: { es: "Únete a Telegram", en: "Join Telegram" },
  giveawaysEmpty: { es: "Aún no hay contenido publicado.", en: "No content published yet." },
  copiedTitle: { es: "¡Copiado!", en: "Copied!" },

  communityFeatureDailyOffers: { es: "Ofertas diarias", en: "Daily offers" },
  communityFeatureVerified: { es: "Comunidad verificada", en: "Verified community" },
  communityFeatureCustomers: { es: "+500 clientes", en: "+500 customers" },
  communityFeatureExclusive: { es: "Contenido exclusivo", en: "Exclusive content" },
  communityBenefitsHeading: { es: "¿Por qué unirse?", en: "Why join?" },
  communityBenefitsSub: { es: "Beneficios exclusivos para miembros", en: "Exclusive benefits for members" },
  benefitExclusiveOffers: { es: "Ofertas Exclusivas", en: "Exclusive Offers" },
  benefitExclusiveOffersDesc: { es: "Descuentos solo para miembros", en: "Member-only discounts" },
  benefitUpdates: { es: "Actualizaciones", en: "Updates" },
  benefitUpdatesDesc: { es: "Nuevos servicios primero", en: "New services first" },
  benefitPremiumContent: { es: "Contenido Premium", en: "Premium Content" },
  benefitPremiumContentDesc: { es: "Acceso a bins y cuentas", en: "Access to bins & accounts" },
  benefitDirectSupport: { es: "Soporte Directo", en: "Direct Support" },
  benefitDirectSupportDesc: { es: "Atención prioritaria", en: "Priority attention" },

  // Not found
  notFoundSubtitle: { es: "Ups! Página no encontrada", en: "Oops! Page not found" },
  returnHome: { es: "Volver al inicio", en: "Return to Home" },

  // Footer
  footerText: { es: "Cuentas Free", en: "Cuentas Free" },
  allRights: { es: "Todos los derechos reservados", en: "All rights reserved" },

  // Legal
  rightsTitle: { es: "Todos los derechos reservados", en: "All rights reserved" },

  // Settings
  settings: { es: "Configuración", en: "Settings" },
  darkMode: { es: "Modo oscuro", en: "Dark mode" },
  language: { es: "Idioma", en: "Language" },
  spanish: { es: "Español", en: "Spanish" },
  english: { es: "Inglés", en: "English" },
  showFloatingButton: { es: "Botón de Telegram", en: "Telegram button" },
  appearance: { es: "Apariencia", en: "Appearance" },

  // Last update
  lastUpdated: { es: "Última actualización", en: "Last updated" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("es");

  const t = useMemo(() => {
    return (key: string): string => {
      const base = translations[key];
      if (!base) return key;
      return language === "es" ? base.es : base.en;
    };
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  // Safety fallback to avoid blank-screen crashes if the provider tree is temporarily broken
  if (!context) {
    return {
      language: "es" as Language,
      setLanguage: () => {},
      t: (key: string) => translations[key]?.es || key,
    };
  }

  return context;
};


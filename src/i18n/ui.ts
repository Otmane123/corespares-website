export const languages = {
  fr: 'Français',
  en: 'English',
};

export const defaultLang = 'fr';

export const ui = {
  fr: {
    // Nav
    'nav.home': 'Accueil',
    'nav.products': 'Produits',
    'nav.sectors': 'Secteurs',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.quote': 'Demander un devis',

    // Footer
    'footer.tagline': 'Distributeur officiel de solutions de filtration Donaldson pour poids lourds et machines industrielles au Maroc.',
    'footer.nav': 'Navigation',
    'footer.products': 'Produits',
    'footer.sectors': 'Secteurs',
    'footer.about': 'À propos',
    'footer.partner': 'Devenir partenaire',
    'footer.quote': 'Demander un devis',
    'footer.contact': 'Contact',
    'footer.air': 'Filtres à air',
    'footer.oil': 'Filtres à huile',
    'footer.fuel': 'Filtres à carburant',
    'footer.cabin': 'Filtres de cabine',
    'footer.hydraulic': 'Filtres hydrauliques',

    // Product hierarchy
    'products.brand.donaldson': 'Donaldson',
    'families.air': 'Filtration air',
    'families.oil': 'Filtration huile',
    'families.fuel': 'Filtration carburant',
    'families.cabin': 'Filtration cabine',
    'families.hydraulic': 'Filtration hydraulique',
    'types.filter': 'Filtres',
    'types.housing': 'Boîtiers',
    'types.accessories': 'Accessoires',
    'types.comingSoon': 'Bientôt',
    'products.searchByPN': 'Rechercher par référence',
    'products.searchPlaceholder': 'Rechercher par référence Donaldson (ex : P181054)',
    'products.searchHelper': 'La recherche vous dirigera vers la boutique officielle Donaldson. Une connexion peut être requise.',
    'footer.btp': 'BTP',
    'footer.mines': 'Mines & Carrières',
    'footer.transport': 'Transport',
    'footer.industry': 'Industrie',
    'footer.distribution': 'Distribution',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Confidentialité',
    'footer.rights': 'Tous droits réservés.',

    // Common CTAs
    'cta.quote': 'Demander un devis',
    'cta.contact': 'Nous contacter',
    'cta.discover': 'Découvrir nos produits',
    'cta.learn': 'En savoir plus',
    'cta.partner': 'Devenir partenaire',
    'cta.see_refs': 'Voir les références',
    'cta.see_sector': 'Voir le secteur',
    'cta.all_products': 'Voir tous les produits',
    'cta.all_sectors': 'Voir tous les secteurs',

    // Breadcrumb
    'breadcrumb.home': 'Accueil',

    // Pages — shared labels
    'page.products': 'Produits',
    'page.sectors': 'Secteurs',
    'page.about': 'À propos',
    'page.contact': 'Contact',
    'page.quote': 'Demande de devis',
    'page.partner': 'Devenir partenaire',
    'page.legal': 'Mentions légales',
    'page.privacy': 'Politique de confidentialité',
  },

  en: {
    // Nav
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.sectors': 'Sectors',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.quote': 'Request a Quote',

    // Footer
    'footer.tagline': 'Official Donaldson filtration distributor for heavy trucks and industrial machinery in Morocco.',
    'footer.nav': 'Navigation',
    'footer.products': 'Products',
    'footer.sectors': 'Sectors',
    'footer.about': 'About',
    'footer.partner': 'Become a partner',
    'footer.quote': 'Request a quote',
    'footer.contact': 'Contact',
    'footer.air': 'Air filters',
    'footer.oil': 'Oil filters',
    'footer.fuel': 'Fuel filters',
    'footer.cabin': 'Cabin filters',
    'footer.hydraulic': 'Hydraulic filters',

    // Product hierarchy
    'products.brand.donaldson': 'Donaldson',
    'families.air': 'Air Filtration',
    'families.oil': 'Oil Filtration',
    'families.fuel': 'Fuel Filtration',
    'families.cabin': 'Cabin Filtration',
    'families.hydraulic': 'Hydraulic Filtration',
    'types.filter': 'Filters',
    'types.housing': 'Housings',
    'types.accessories': 'Accessories',
    'types.comingSoon': 'Soon',
    'products.searchByPN': 'Search by reference',
    'products.searchPlaceholder': 'Search by Donaldson reference (e.g. P181054)',
    'products.searchHelper': 'Search will redirect to the official Donaldson shop. A login may be required.',
    'footer.btp': 'Construction',
    'footer.mines': 'Mining & Quarrying',
    'footer.transport': 'Transport',
    'footer.industry': 'Industry',
    'footer.distribution': 'Distribution',
    'footer.legal': 'Legal Notice',
    'footer.privacy': 'Privacy Policy',
    'footer.rights': 'All rights reserved.',

    // Common CTAs
    'cta.quote': 'Request a Quote',
    'cta.contact': 'Contact Us',
    'cta.discover': 'Discover our products',
    'cta.learn': 'Learn more',
    'cta.partner': 'Become a partner',
    'cta.see_refs': 'View references',
    'cta.see_sector': 'View sector',
    'cta.all_products': 'View all products',
    'cta.all_sectors': 'View all sectors',

    // Breadcrumb
    'breadcrumb.home': 'Home',

    // Pages — shared labels
    'page.products': 'Products',
    'page.sectors': 'Sectors',
    'page.about': 'About',
    'page.contact': 'Contact',
    'page.quote': 'Quote Request',
    'page.partner': 'Become a Partner',
    'page.legal': 'Legal Notice',
    'page.privacy': 'Privacy Policy',
  },
} as const;

export type Lang = keyof typeof ui;
export type UiKey = keyof typeof ui['fr'];

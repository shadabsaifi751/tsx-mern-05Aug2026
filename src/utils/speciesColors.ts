export interface SpeciesTheme {
  name: string;
  primary: string;
  glow: string;
  border: string;
  cardBg: string;
  badgeBg: string;
  badgeText: string;
  ringColor: string;
  gradient: string;
}

export const DEFAULT_SPECIES_THEME: SpeciesTheme = {
  name: 'Human / Standard',
  primary: '#F59E0B', // Amber
  glow: 'rgba(245, 158, 11, 0.35)',
  border: 'rgba(245, 158, 11, 0.4)',
  cardBg: 'rgba(245, 158, 11, 0.05)',
  badgeBg: 'rgba(245, 158, 11, 0.15)',
  badgeText: '#FBBF24',
  ringColor: '#F59E0B',
  gradient: 'from-amber-500/20 via-slate-900/40 to-slate-950',
};

export const SPECIES_THEMES: Record<string, SpeciesTheme> = {
  // Droid (e.g. C-3PO, R2-D2)
  'droid': {
    name: 'Droid',
    primary: '#06B6D4', // Cyan / Electric Blue
    glow: 'rgba(6, 182, 212, 0.45)',
    border: 'rgba(6, 182, 212, 0.45)',
    cardBg: 'rgba(6, 182, 212, 0.07)',
    badgeBg: 'rgba(6, 182, 212, 0.2)',
    badgeText: '#22D3EE',
    ringColor: '#06B6D4',
    gradient: 'from-cyan-500/25 via-slate-900/40 to-slate-950',
  },
  // Wookiee (e.g. Chewbacca)
  'wookiee': {
    name: 'Wookiee',
    primary: '#D97706', // Warm Amber / Bronze
    glow: 'rgba(217, 119, 6, 0.45)',
    border: 'rgba(217, 119, 6, 0.45)',
    cardBg: 'rgba(217, 119, 6, 0.08)',
    badgeBg: 'rgba(217, 119, 6, 0.2)',
    badgeText: '#FBBF24',
    ringColor: '#D97706',
    gradient: 'from-amber-600/25 via-slate-900/40 to-slate-950',
  },
  // Rodian (e.g. Greedo)
  'rodian': {
    name: 'Rodian',
    primary: '#10B981', // Emerald
    glow: 'rgba(16, 185, 129, 0.45)',
    border: 'rgba(16, 185, 129, 0.45)',
    cardBg: 'rgba(16, 185, 129, 0.08)',
    badgeBg: 'rgba(16, 185, 129, 0.2)',
    badgeText: '#34D399',
    ringColor: '#10B981',
    gradient: 'from-emerald-500/25 via-slate-900/40 to-slate-950',
  },
  // Hutt (e.g. Jabba)
  'hutt': {
    name: 'Hutt',
    primary: '#84CC16', // Lime
    glow: 'rgba(132, 204, 22, 0.45)',
    border: 'rgba(132, 204, 22, 0.45)',
    cardBg: 'rgba(132, 204, 22, 0.08)',
    badgeBg: 'rgba(132, 204, 22, 0.2)',
    badgeText: '#A3E635',
    ringColor: '#84CC16',
    gradient: 'from-lime-500/25 via-slate-900/40 to-slate-950',
  },
  // Yoda's species
  "yoda's species": {
    name: "Yoda's Species",
    primary: '#22C55E', // Green
    glow: 'rgba(34, 197, 94, 0.5)',
    border: 'rgba(34, 197, 94, 0.5)',
    cardBg: 'rgba(34, 197, 94, 0.09)',
    badgeBg: 'rgba(34, 197, 94, 0.2)',
    badgeText: '#4ADE80',
    ringColor: '#22C55E',
    gradient: 'from-green-500/25 via-slate-900/40 to-slate-950',
  },
  // Trandoshan (e.g. Bossk)
  'trandoshan': {
    name: 'Trandoshan',
    primary: '#EAB308', // Yellow
    glow: 'rgba(234, 179, 8, 0.45)',
    border: 'rgba(234, 179, 8, 0.45)',
    cardBg: 'rgba(234, 179, 8, 0.08)',
    badgeBg: 'rgba(234, 179, 8, 0.2)',
    badgeText: '#FDE047',
    ringColor: '#EAB308',
    gradient: 'from-yellow-500/25 via-slate-900/40 to-slate-950',
  },
  // Mon Calamari (e.g. Ackbar)
  'mon calamari': {
    name: 'Mon Calamari',
    primary: '#3B82F6', // Blue
    glow: 'rgba(59, 130, 246, 0.45)',
    border: 'rgba(59, 130, 246, 0.45)',
    cardBg: 'rgba(59, 130, 246, 0.08)',
    badgeBg: 'rgba(59, 130, 246, 0.2)',
    badgeText: '#60A5FA',
    ringColor: '#3B82F6',
    gradient: 'from-blue-500/25 via-slate-900/40 to-slate-950',
  },
  // Ewok (e.g. Wicket)
  'ewok': {
    name: 'Ewok',
    primary: '#A16207', // Earth Brown
    glow: 'rgba(161, 98, 7, 0.45)',
    border: 'rgba(161, 98, 7, 0.45)',
    cardBg: 'rgba(161, 98, 7, 0.08)',
    badgeBg: 'rgba(161, 98, 7, 0.2)',
    badgeText: '#CA8A04',
    ringColor: '#A16207',
    gradient: 'from-amber-700/25 via-slate-900/40 to-slate-950',
  },
  // Sullustan (e.g. Nien Nunb)
  'sullustan': {
    name: 'Sullustan',
    primary: '#6366F1', // Indigo
    glow: 'rgba(99, 102, 241, 0.45)',
    border: 'rgba(99, 102, 241, 0.45)',
    cardBg: 'rgba(99, 102, 241, 0.08)',
    badgeBg: 'rgba(99, 102, 241, 0.2)',
    badgeText: '#818CF8',
    ringColor: '#6366F1',
    gradient: 'from-indigo-500/25 via-slate-900/40 to-slate-950',
  },
  // Neimoidian
  'neimoidian': {
    name: 'Neimoidian',
    primary: '#0D9488', // Teal
    glow: 'rgba(13, 148, 136, 0.45)',
    border: 'rgba(13, 148, 136, 0.45)',
    cardBg: 'rgba(13, 148, 136, 0.08)',
    badgeBg: 'rgba(13, 148, 136, 0.2)',
    badgeText: '#2DD4BF',
    ringColor: '#0D9488',
    gradient: 'from-teal-500/25 via-slate-900/40 to-slate-950',
  },
  // Gungan (e.g. Jar Jar)
  'gungan': {
    name: 'Gungan',
    primary: '#14B8A6', // Aquamarine
    glow: 'rgba(20, 184, 166, 0.45)',
    border: 'rgba(20, 184, 166, 0.45)',
    cardBg: 'rgba(20, 184, 166, 0.08)',
    badgeBg: 'rgba(20, 184, 166, 0.2)',
    badgeText: '#2DD4BF',
    ringColor: '#14B8A6',
    gradient: 'from-teal-500/25 via-slate-900/40 to-slate-950',
  },
  // Toydarian (e.g. Watto)
  'toydarian': {
    name: 'Toydarian',
    primary: '#0284C7', // Sky Blue
    glow: 'rgba(2, 132, 199, 0.45)',
    border: 'rgba(2, 132, 199, 0.45)',
    cardBg: 'rgba(2, 132, 199, 0.08)',
    badgeBg: 'rgba(2, 132, 199, 0.2)',
    badgeText: '#38BDF8',
    ringColor: '#0284C7',
    gradient: 'from-sky-500/25 via-slate-900/40 to-slate-950',
  },
  // Dug (e.g. Sebulba)
  'dug': {
    name: 'Dug',
    primary: '#EA580C', // Orange
    glow: 'rgba(234, 88, 12, 0.45)',
    border: 'rgba(234, 88, 12, 0.45)',
    cardBg: 'rgba(234, 88, 12, 0.08)',
    badgeBg: 'rgba(234, 88, 12, 0.2)',
    badgeText: '#FB923C',
    ringColor: '#EA580C',
    gradient: 'from-orange-500/25 via-slate-900/40 to-slate-950',
  },
  // Twi'lek (e.g. Aayla Secura)
  "twi'lek": {
    name: "Twi'lek",
    primary: '#A855F7', // Purple
    glow: 'rgba(168, 85, 247, 0.45)',
    border: 'rgba(168, 85, 247, 0.45)',
    cardBg: 'rgba(168, 85, 247, 0.08)',
    badgeBg: 'rgba(168, 85, 247, 0.2)',
    badgeText: '#C084FC',
    ringColor: '#A855F7',
    gradient: 'from-purple-500/25 via-slate-900/40 to-slate-950',
  },
  // Zabrak (e.g. Darth Maul)
  'zabrak': {
    name: 'Zabrak',
    primary: '#EF4444', // Sith Crimson
    glow: 'rgba(239, 68, 68, 0.5)',
    border: 'rgba(239, 68, 68, 0.5)',
    cardBg: 'rgba(239, 68, 68, 0.09)',
    badgeBg: 'rgba(239, 68, 68, 0.2)',
    badgeText: '#F87171',
    ringColor: '#EF4444',
    gradient: 'from-red-500/25 via-slate-900/40 to-slate-950',
  },
  // Kaminoan
  'kaminoan': {
    name: 'Kaminoan',
    primary: '#93C5FD', // Ice Blue
    glow: 'rgba(147, 197, 253, 0.45)',
    border: 'rgba(147, 197, 253, 0.45)',
    cardBg: 'rgba(147, 197, 253, 0.08)',
    badgeBg: 'rgba(147, 197, 253, 0.2)',
    badgeText: '#BFDBFE',
    ringColor: '#93C5FD',
    gradient: 'from-blue-300/25 via-slate-900/40 to-slate-950',
  },
  // Togruta (e.g. Shaak Ti)
  'togruta': {
    name: 'Togruta',
    primary: '#EC4899', // Pink
    glow: 'rgba(236, 72, 153, 0.45)',
    border: 'rgba(236, 72, 153, 0.45)',
    cardBg: 'rgba(236, 72, 153, 0.08)',
    badgeBg: 'rgba(236, 72, 153, 0.2)',
    badgeText: '#F472B6',
    ringColor: '#EC4899',
    gradient: 'from-pink-500/25 via-slate-900/40 to-slate-950',
  },
  // Kaleesh (e.g. General Grievous)
  'kaleesh': {
    name: 'Kaleesh',
    primary: '#DC2626', // Deep Red
    glow: 'rgba(220, 38, 38, 0.5)',
    border: 'rgba(220, 38, 38, 0.5)',
    cardBg: 'rgba(220, 38, 38, 0.09)',
    badgeBg: 'rgba(220, 38, 38, 0.2)',
    badgeText: '#EF4444',
    ringColor: '#DC2626',
    gradient: 'from-red-600/25 via-slate-900/40 to-slate-950',
  },
  // Pau'an
  "pau'an": {
    name: "Pau'an",
    primary: '#64748B', // Slate
    glow: 'rgba(100, 116, 139, 0.45)',
    border: 'rgba(100, 116, 139, 0.45)',
    cardBg: 'rgba(100, 116, 139, 0.08)',
    badgeBg: 'rgba(100, 116, 139, 0.2)',
    badgeText: '#94A3B8',
    ringColor: '#64748B',
    gradient: 'from-slate-500/25 via-slate-900/40 to-slate-950',
  },
};

/**
 * Returns the species theme palette based on species name string or URL.
 */
export function getSpeciesTheme(speciesNameOrKey?: string | null): SpeciesTheme {
  if (!speciesNameOrKey) {
    return DEFAULT_SPECIES_THEME;
  }
  const key = speciesNameOrKey.toLowerCase().trim();
  if (SPECIES_THEMES[key]) {
    return SPECIES_THEMES[key];
  }

  // Fallback hash color for unlisted species to ensure all species get distinct vivid colors
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = key.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash % 360);
  const primary = `hsl(${hue}, 85%, 60%)`;
  const glow = `hsla(${hue}, 85%, 60%, 0.45)`;

  return {
    name: speciesNameOrKey,
    primary,
    glow,
    border: `hsla(${hue}, 85%, 60%, 0.4)`,
    cardBg: `hsla(${hue}, 85%, 60%, 0.07)`,
    badgeBg: `hsla(${hue}, 85%, 60%, 0.18)`,
    badgeText: `hsl(${hue}, 90%, 75%)`,
    ringColor: primary,
    gradient: `from-[hsl(${hue},70%,50%)]/20 via-slate-900/40 to-slate-950`,
  };
}

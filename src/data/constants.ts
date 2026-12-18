export type ThemePaletteId =
  | 'emerald'
  | 'saffron'
  | 'cobalt'
  | 'monochrome'
  | 'neon-cyber';

export type ThemeMode = 'dark' | 'light';

export interface ThemePaletteOption {
  id: ThemePaletteId;
  name: string;
  swatch: string;
  secondarySwatch: string;
  tag: string;
}

export const APK_DOWNLOAD_URL =
  'https://github.com/dhruv702/Dhruv-Repository/releases/download/Ledger-bill/LedgerBillv1.0.apk';

export const GITHUB_REPO_URL = 'https://github.com/dhruv702/Dhruv-Repository';

export const THEME_PALETTES: ThemePaletteOption[] = [
  {
    id: 'monochrome',
    name: 'B&W',
    swatch: '#ffffff',
    secondarySwatch: '#18181b',
    tag: 'Pure B&W',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    swatch: '#10b981',
    secondarySwatch: '#14b8a6',
    tag: 'Material You',
  },
  {
    id: 'saffron',
    name: 'Saffron',
    swatch: '#f97316',
    secondarySwatch: '#f59e0b',
    tag: 'Bharat Gold',
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    swatch: '#3b82f6',
    secondarySwatch: '#6366f1',
    tag: 'Fintech Blue',
  },
  {
    id: 'neon-cyber',
    name: 'Cyber',
    swatch: '#06b6d4',
    secondarySwatch: '#d946ef',
    tag: 'OLED Pop',
  },
];

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Invoice Templates', href: '#templates' },
  { label: 'AI Assistant (12 Tools)', href: '#ai-suite' },
  { label: 'Privacy & Offline', href: '#privacy' },
  { label: 'Tech Stack', href: '#tech-stack' },
];

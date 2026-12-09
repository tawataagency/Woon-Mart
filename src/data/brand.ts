export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accentLight: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  locationLabel: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'woon-mart',
  persianName: 'وون مارت',
  latinName: 'Woon Mart',
  locationLabel: 'اصفهان',
  domainTitle: 'لوازم خانه، آشپزخانه و جهیزیه',
  slogan: 'آشپزخانه‌ای زیبا و رویایی، به سبک وون مارت',
  description:
    'فروشگاه وون مارت (Woon Mart) مستقر در اصفهان، ارائه‌دهنده انواع قابلمه، ظروف چینی، ظروف پخت‌وپز، لوازم پذیرایی و ملزومات جهیزیه با تمرکز بر طراحی شیک، مدرن و کاربردی برای خانواده‌ها و زوج‌های جوان.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط عرضه به‌صورت نمونه نمایش داده شده‌اند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/468492106_1113099477101299_5098379300314913327_n_ddd9c79a.jpg`,
  palette: {
    primary: '#b84a6a',
    primaryHover: '#9d3b58',
    primarySoft: 'rgba(184, 74, 106, 0.11)',
    accentLight: '#f2b8c6',
    secondary: '#2d6a5e',
    background: '#faf8f9',
    surface: '#ffffff',
    surfaceAlt: '#f4eff2',
    text: '#161417',
    muted: '#665d63',
    border: '#e8e0e4',
    dark: '#111113',
    darkElevated: '#1d1d21',
  },
  searchKeywords: [
    'سرویس قابلمه',
    'ظروف چینی',
    'لوازم پذیرایی',
    'قابلمه چدنی',
    'اسپرسوساز',
    'پکیج جهیزیه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent-light', palette.accentLight);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}

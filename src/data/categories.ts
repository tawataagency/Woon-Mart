export type CategoryId =
  | 'all'
  | 'cookware'
  | 'dinnerware'
  | 'serving'
  | 'appliances'
  | 'trousseau';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب خانه و آشپزخانه در فروشگاه نمونه وون مارت',
  },
  {
    id: 'cookware',
    title: 'قابلمه و پخت‌وپز',
    shortTitle: 'قابلمه',
    description: 'سرویس‌های قابلمه گرانیتی، تابه و ظروف چدنی لعاب‌دار',
  },
  {
    id: 'dinnerware',
    title: 'ظروف چینی و غذاخوری',
    shortTitle: 'ظروف چینی',
    description: 'سرویس‌های چینی استخوانی، قاشق و چنگال و ظروف سرو غذا',
  },
  {
    id: 'serving',
    title: 'لوازم پذیرایی و سرو',
    shortTitle: 'پذیرایی',
    description: 'سینی، سرویس چای‌خوری، استند شیرینی و ظروف کریستال',
  },
  {
    id: 'appliances',
    title: 'لوازم برقی آشپزخانه',
    shortTitle: 'برقی',
    description: 'کتری برقی، اسپرسوساز رومیزی و هواپزهای مدرن',
  },
  {
    id: 'trousseau',
    title: 'ملزومات جهیزیه',
    shortTitle: 'جهیزیه',
    description: 'پکیج‌های هماهنگ و اکسسوری‌های کاربردی چیدمان آشپزخانه عروس',
  },
];

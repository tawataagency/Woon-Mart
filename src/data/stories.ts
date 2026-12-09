import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'cookware'
  | 'porcelain'
  | 'tea'
  | 'flame'
  | 'appliance'
  | 'cutlery'
  | 'crystal'
  | 'trousseau';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cookware',
    title: 'قابلمه Rosé',
    icon: 'cookware',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس ۱۰ پارچه گرانیتی Rosé',
        caption: 'ترکیب رنگ صورتی پودری و کرم استخوانی با دسته‌های طلایی شامپاینی برای آشپزخانه‌ای مدرن.',
        accentLabel: 'پخت‌وپز شیک',
        targetProductId: 'woon-granite-10pc',
        gradientClass: 'from-[#141215] via-[#3a202a] to-[#111113]',
      },
      {
        id: 'st-1-2',
        headline: 'موجود در سایز ۱۰ پارچه و ۱۴ پارچه',
        caption: 'متناسب با نیاز روزانه خانواده‌ها و تکمیل سبد جهیزیه در فروشگاه وون مارت اصفهان.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'woon-granite-10pc',
        gradientClass: 'from-[#181417] via-[#2c1a22] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-porcelain',
    title: 'چینی دورطلا',
    icon: 'porcelain',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سرویس غذاخوری چینی ۳۰ و ۹۸ پارچه',
        caption: 'چینی استخوانی سفید شیری با حاشیه طلایی مات برای میزبانی رسمی و روزمره.',
        accentLabel: 'سفره‌آرایی',
        targetProductId: 'woon-porcelain-30pc',
        gradientClass: 'from-[#19171a] via-[#30242a] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-tea',
    title: 'ست پذیرایی',
    icon: 'tea',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پذیرایی عصرانه با پایه دوطبقه',
        caption: 'سینی لب‌طلایی، فنجان و نعلبکی و استند شیرینی‌خوری هماهنگ.',
        accentLabel: 'میزبانی خاص',
        targetProductId: 'woon-tea-pastry-set',
        gradientClass: 'from-[#151316] via-[#2b2025] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-dutch-oven',
    title: 'قابلمه چدنی',
    icon: 'flame',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'قابلمه چدنی لعاب‌دار Heritage',
        caption: 'پخت آرام و یکنواخت روی اجاق و داخل فر با رنگ صورتی چرک یا کرم صدفی.',
        accentLabel: 'پخت حرفه‌ای',
        targetProductId: 'woon-dutch-oven-24',
        gradientClass: 'from-[#1a1517] via-[#3b222c] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-barista',
    title: 'کافه‌بار خانه',
    icon: 'appliance',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست اسپرسوساز و کتری رزگلد',
        caption: 'طراحی مینیمال ذغالی مات و رزگلد برای دم‌آوری قهوه و چای در خانه.',
        accentLabel: 'لوازم برقی',
        targetProductId: 'woon-espresso-kettle-duo',
        gradientClass: 'from-[#111113] via-[#232024] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-cutlery',
    title: 'قاشق و چنگال',
    icon: 'cutlery',
    slides: [
      {
        id: 'st-6-1',
        headline: 'سرویس ۲۴ پارچه استیل رزگلد',
        caption: 'طراحی متوازن با دسته مشکی مات و جعبه کادویی شکیل.',
        accentLabel: 'تکمیل میز',
        targetProductId: 'woon-cutlery-24pc',
        gradientClass: 'from-[#171518] via-[#2a2124] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-crystal',
    title: 'پارچ کریستال',
    icon: 'crystal',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست پارچ و ۶ لیوان لب‌طلا',
        caption: 'تراش شیاردار و شفافیت درخشان برای سرو نوشیدنی در مهمانی.',
        accentLabel: 'کریستال سرو',
        targetProductId: 'woon-crystal-carafe-set',
        gradientClass: 'from-[#151417] via-[#242129] to-[#111113]',
      },
    ],
  },
  {
    id: 'story-trousseau',
    title: 'پکیج جهیزیه',
    icon: 'trousseau',
    badge: 'عروس',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پکیج هماهنگ جهیزیه وون مارت',
        caption: 'سرویس قابلمه، چینی غذاخوری و ست جاادویه در تم رنگی یکدست برای عروس‌خانم‌ها.',
        accentLabel: 'چیدمان رویایی',
        targetProductId: 'woon-trousseau-starter-pack',
        gradientClass: 'from-[#1a1317] via-[#40222f] to-[#111113]',
      },
    ],
  },
];

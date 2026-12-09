import type { CategoryId } from './categories';

import heroWoonMartImg from '../assets/images/hero_woonmart_kitchen_1796817053514.jpg';
import graniteCookwareImg from '../assets/images/product_granite_cookware_1796817054497.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1796817054800.jpg';
import servingTeaSetImg from '../assets/images/product_serving_tea_set_1796817055127.jpg';
import espressoKettleImg from '../assets/images/product_espresso_kettle_1796817054822.jpg';
import castIronDutchOvenImg from '../assets/images/product_cast_iron_dutch_oven_1796817057172.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-dream-kitchen',
    eyebrow: 'فروشگاه لوازم خانه و آشپزخانه وون مارت · اصفهان',
    title: 'آشپزخانه‌ای زیبا و رویایی برای خانه شما',
    subtitle: 'کلکسیون منتخب قابلمه، ظروف چینی و لوازم پذیرایی مدرن با چیدمان هماهنگ برای خانواده‌ها و جهیزیه',
    ctaLabel: 'مشاهده سرویس قابلمه Rosé',
    targetProductId: 'woon-granite-10pc',
    image: heroWoonMartImg,
    gradientBg: 'from-[#111113] via-[#1c1619] to-[#2a1d23]',
  },
  {
    id: 'slide-porcelain',
    eyebrow: 'ویژه جهیزیه و مهمانی‌های شیک',
    title: 'ظروف چینی استخوانی با حاشیه طلایی',
    subtitle: 'ظرافت، لعاب شفاف و بسته‌بندی کامل ۶ نفره و ۱۲ نفره برای چیدمان میز غذاخوری رویایی',
    ctaLabel: 'بررسی سرویس چینی',
    targetProductId: 'woon-porcelain-30pc',
    image: porcelainDinnerwareImg,
    gradientBg: 'from-[#141215] via-[#221a1e] to-[#111113]',
  },
  {
    id: 'slide-hospitality',
    eyebrow: 'پذیرایی و کافه‌بار خانگی',
    title: 'ست‌های چای‌خوری، شیرینی و قهوه',
    subtitle: 'از سینی‌های پذیرایی لب‌طلایی تا اسپرسوساز و کتری گردن‌غازی با رنگ‌بندی خاص',
    ctaLabel: 'مشاهده لوازم پذیرایی',
    targetCategory: 'serving',
    image: servingTeaSetImg,
    gradientBg: 'from-[#111113] via-[#241b20] to-[#17171a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره',
    title: 'سرویس قابلمه و چدن',
    subtitle: 'روکش گرانیتی و لعاب‌دار',
    categoryId: 'cookware',
    image: graniteCookwareImg,
    surfaceGradient: 'from-[#161417] via-[#261c21] to-[#3c232d]',
  },
  {
    id: 'quad-dinnerware',
    tag: 'سفره‌آرایی شیک',
    title: 'ظروف چینی و قاشق',
    subtitle: 'طراحی ظریف دورطلا',
    categoryId: 'dinnerware',
    image: porcelainDinnerwareImg,
    surfaceGradient: 'from-[#1b191d] via-[#282226] to-[#3a2a31]',
  },
  {
    id: 'quad-serving',
    tag: 'میزبانی خاص',
    title: 'لوازم پذیرایی و سرو',
    subtitle: 'ست چای، استند و کریستال',
    categoryId: 'serving',
    image: servingTeaSetImg,
    surfaceGradient: 'from-[#141316] via-[#241d22] to-[#3b252e]',
  },
  {
    id: 'quad-appliances',
    tag: 'مدرن و کاربردی',
    title: 'لوازم برقی آشپزخانه',
    subtitle: 'اسپرسوساز، کتری و هواپز',
    categoryId: 'appliances',
    image: espressoKettleImg,
    surfaceGradient: 'from-[#111113] via-[#1f1e22] to-[#2f2329]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-zarin', name: 'Zarin Iran', subtitle: 'ظروف چینی استخوانی و غذاخوری' },
  { id: 'b-karaca', name: 'Karaca', subtitle: 'سرویس قابلمه و چای‌خوری مدرن' },
  { id: 'b-korkmaz', name: 'Korkmaz', subtitle: 'استیل و لوازم پخت‌وپز خانگی' },
  { id: 'b-wmf', name: 'WMF', subtitle: 'سرویس قاشق، چنگال و ظروف استیل' },
  { id: 'b-lecreuset', name: 'Le Creuset', subtitle: 'قابلمه‌های چدنی لعاب‌دار' },
  { id: 'b-tefal', name: 'Tefal', subtitle: 'تابه و سرویس‌های نچسب روزمره' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-smeg', name: 'Smeg', subtitle: 'لوازم برقی رومیزی سبک کلاسیک' },
  { id: 'b-delonghi', name: 'DeLonghi', subtitle: 'اسپرسوساز و تجهیزات قهوه' },
  { id: 'b-pasabahce', name: 'Pasabahce', subtitle: 'ظروف بلور و کریستال پذیرایی' },
  { id: 'b-pyrex', name: 'Pyrex', subtitle: 'ظروف پیرکس و پخت داخل فر' },
  { id: 'b-zwilling', name: 'Zwilling', subtitle: 'سرویس کارد و ابزار آشپزخانه' },
  { id: 'b-bormioli', name: 'Bormioli', subtitle: 'پارچ، لیوان و شیشه ایتالیایی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cookware',
    title: 'قابلمه‌های گرانیتی و چدنی',
    subtitle: 'توزیع حرارت یکنواخت با رنگ‌های پودری و کرم',
    categoryId: 'cookware',
    image: castIronDutchOvenImg,
  },
  {
    id: 'spot-dinnerware',
    title: 'سرویس چینی و لوازم پذیرایی',
    subtitle: 'انتخابی شیک برای مهمانی‌ها و جهیزیه عروس',
    categoryId: 'dinnerware',
    image: porcelainDinnerwareImg,
  },
];

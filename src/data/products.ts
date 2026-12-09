import type { CategoryId } from './categories';

import graniteCookwareImg from '../assets/images/product_granite_cookware_1796817054497.jpg';
import porcelainDinnerwareImg from '../assets/images/product_porcelain_dinnerware_1796817054800.jpg';
import servingTeaSetImg from '../assets/images/product_serving_tea_set_1796817055127.jpg';
import espressoKettleImg from '../assets/images/product_espresso_kettle_1796817054822.jpg';
import castIronDutchOvenImg from '../assets/images/product_cast_iron_dutch_oven_1796817057172.jpg';
import cutleryGoldSvg from '../assets/images/product_cutlery_gold.svg';
import airfryerCeramicSvg from '../assets/images/product_airfryer_ceramic.svg';
import spiceJarSetSvg from '../assets/images/product_spice_jar_set.svg';
import crystalGobletSvg from '../assets/images/product_crystal_goblet.svg';
import bridalTrousseauSvg from '../assets/images/product_bridal_trousseau.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'woon-granite-10pc',
    title: 'سرویس قابلمه گرانیتی ۱۰ پارچه وون مارت مدل Rosé',
    englishModel: 'Woon Mart Rosé Cookware 10pc',
    brandName: 'Woon Mart',
    categoryId: 'cookware',
    categoryLabel: 'قابلمه و پخت‌وپز',
    image: graniteCookwareImg,
    gallery: [graniteCookwareImg, castIronDutchOvenImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس قابلمه و تابه نچسب با روکش گرانیتی چندلایه، درپوش شیشه‌ای پیرکس و دسته‌های طلایی شامپاینی.',
    fullDescription:
      'سرویس پخت‌وپز نمونه Rosé با ترکیب رنگ صورتی مات و کرم استخوانی، برای آشپزخانه‌های مدرن و چیدمان جهیزیه طراحی شده است. بدنه آلومینیوم دایکاست گرما را به‌صورت یکنواخت پخش می‌کند و شست‌وشوی آسانی دارد (مشخصات نمایشی).',
    variants: [
      {
        id: 'rose-10pc-blush',
        label: 'صورتی پودری و کرم · ۱۰ پارچه',
        colorName: 'صورتی پودری و کرم',
        colorHex: '#d89aa8',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۰ پارچه (مناسب ۶ نفره)',
        price: 8950000,
        originalPrice: 10200000,
        stock: 9,
        image: graniteCookwareImg,
      },
      {
        id: 'rose-10pc-cream',
        label: 'کرم صدفی · ۱۰ پارچه',
        colorName: 'کرم صدفی',
        colorHex: '#e7dfd3',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۰ پارچه (مناسب ۶ نفره)',
        price: 8750000,
        originalPrice: 9900000,
        stock: 6,
        image: graniteCookwareImg,
      },
      {
        id: 'rose-14pc-charcoal',
        label: 'ذغالی مات · ۱۴ پارچه',
        colorName: 'ذغالی مات',
        colorHex: '#27272a',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۴ پارچه (پکیج کامل جهیزیه)',
        price: 11800000,
        stock: 0,
        image: graniteCookwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'آلومینیوم دایکاست با انتقال حرارت یکنواخت (نمونه)' },
      { label: 'پوشش داخلی', value: 'گرانیت چندلایه نچسب بدون مواد مضر' },
      { label: 'اقلام سرویس ۱۰ پارچه', value: '۳ قابلمه سایز ۲۰، ۲۴ و ۲۸ + تابه ۲۸ و شیرجوش ۱۸' },
      { label: 'جنس درپوش و دسته‌ها', value: 'شیشه سکوریت لب‌فلزی با دسته‌های استیل شامپاینی' },
      { label: 'سازگاری با اجاق', value: 'مناسب اجاق گازی، سرامیکی و برقی' },
    ],
    faqs: [
      {
        question: 'این سرویس برای چه خانواده‌ها یا چیدمان‌هایی مناسب‌تر است؟',
        answer:
          'نسخه ۱۰ پارچه برای استفاده روزمره زوج‌های جوان و خانواده‌های ۴ تا ۶ نفره و نسخه ۱۴ پارچه برای تکمیل سبد جهیزیه بسیار کاربردی است.',
      },
      {
        question: 'نحوه شست‌وشوی بهتر ظروف گرانیتی چگونه است؟',
        answer:
          'برای دوام بیشتر پوشش نچسب، پس از خنک شدن ظرف با ابر نرم و شوینده ملایم شسته شود و از قاشق چوبی یا سیلیکونی استفاده گردد.',
      },
    ],
  },
  {
    id: 'woon-porcelain-30pc',
    title: 'سرویس غذاخوری چینی استخوانی ۳۰ پارچه دورطلا وون مارت',
    englishModel: 'Woon Mart Ivory Rim Porcelain 30pc',
    brandName: 'Woon Mart',
    categoryId: 'dinnerware',
    categoryLabel: 'ظروف چینی و غذاخوری',
    image: porcelainDinnerwareImg,
    gallery: [porcelainDinnerwareImg, cutleryGoldSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سرویس چینی ظریف سفید شیری با حاشیه طلایی مات، شامل پلوخوری، خورشت‌خوری، پیش‌دستی و دیس پذیرایی.',
    fullDescription:
      'این سرویس غذاخوری نمونه با لعاب شفاف، وزن متعادل و لبه‌های ظریف طلایی جلوه‌ای اشرافی و در عین حال مدرن به میز ناهارخوری می‌بخشد. برای پذیرایی مهمانی‌ها و چیدمان جهیزیه گزینه‌ای پرطرفدار است.',
    variants: [
      {
        id: 'porc-30pc-gold',
        label: 'سفید دورطلا · ۳۰ پارچه (۶ نفره)',
        colorName: 'سفید دورطلا',
        colorHex: '#d4af37',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۳۰ پارچه (۶ نفره)',
        price: 7400000,
        originalPrice: 8450000,
        stock: 11,
        image: porcelainDinnerwareImg,
      },
      {
        id: 'porc-98pc-platinum',
        label: 'سفید دورپلاتین · ۹۸ پارچه (۱۲ نفره)',
        colorName: 'سفید دورپلاتین',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۹۸ پارچه (سرویس کامل ۱۲ نفره)',
        price: 16900000,
        originalPrice: 18900000,
        stock: 4,
        image: porcelainDinnerwareImg,
      },
    ],
    specs: [
      { label: 'نوع متریال', value: 'چینی استخوانی ظریف با لعاب براق (نمونه)' },
      { label: 'ترکیب ۳۰ پارچه', value: '۶ پلوخوری، ۶ خورشت‌خوری، ۶ پیش‌دستی، ۶ پیاله، ۲ دیس، سوپ‌خوری و نمک‌پاش' },
      { label: 'نوع حاشیه', value: 'طلایی یا پلاتینیوم مات مقاوم در برابر کدر شدن' },
      { label: 'شست‌وشو', value: 'توصیه به شست‌وشو با برنامه ملایم ماشین ظرف‌شویی برای حفظ درخشش حاشیه' },
    ],
    faqs: [
      {
        question: 'آیا امکان سفارش سرویس ۱۲ نفره برای جهیزیه وجود دارد؟',
        answer:
          'بله، در بخش انتخاب تعداد پارچه می‌توانید نسخه ۹۸ پارچه (۱۲ نفره کامل همراه سوپ‌خوری و سرویس چای) را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'woon-tea-pastry-set',
    title: 'ست پذیرایی چای و شیرینی سینی‌دار و پایه دوطبقه وون مارت',
    englishModel: 'Woon Mart Royal Tea & Pastry Set',
    brandName: 'Woon Mart',
    categoryId: 'serving',
    categoryLabel: 'لوازم پذیرایی و سرو',
    image: servingTeaSetImg,
    gallery: [servingTeaSetImg, crystalGobletSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'مجموعه کامل پذیرایی شامل قوری، قندان، شکرپاش، فنجان و نعلبکی، سینی لب‌طلایی و استند دوطبقه شیرینی.',
    fullDescription:
      'ست پذیرایی نمونه وون مارت با نقوش لطیف برگ طلایی روی چینی سفید، میز عصرانه و پذیرایی از مهمانان را به‌سادگی هماهنگ و چشم‌نواز می‌کند.',
    variants: [
      {
        id: 'tea-full-gold',
        label: 'سفید و طلایی · ست کامل + پایه شیرینی',
        colorName: 'سفید و طلایی',
        colorHex: '#d4a373',
        optionGroupLabel: 'ترکیب ست',
        optionValue: 'ست کامل چای + استند دوطبقه + سینی',
        price: 5650000,
        originalPrice: 6400000,
        stock: 8,
        image: servingTeaSetImg,
      },
      {
        id: 'tea-tray-only',
        label: 'عاجی و طلایی · سرویس چای و سینی',
        colorName: 'عاجی و طلایی',
        colorHex: '#e5d3b3',
        optionGroupLabel: 'ترکیب ست',
        optionValue: 'سرویس ۶ نفره چای + سینی گرد',
        price: 4200000,
        stock: 12,
        image: servingTeaSetImg,
      },
    ],
    specs: [
      { label: 'جنس ظروف', value: 'چینی لعاب‌دار ظریف با یراق و دسته فلزی رنگ ثابت (نمونه)' },
      { label: 'قطر سینی گرد', value: '۳۶ سانتی‌متر با دیواره فلزی طلایی' },
      { label: 'پایه شیرینی', value: 'دوطبقه قابل باز شدن با میله استیل طلایی' },
    ],
    faqs: [
      {
        question: 'آیا پایه دوطبقه برای شست‌وشو و نگهداری باز می‌شود؟',
        answer: 'بله، بشقاب‌های چینی پایه دوطبقه به‌راحتی از میله مرکزی جدا می‌شوند.',
      },
    ],
  },
  {
    id: 'woon-dutch-oven-24',
    title: 'قابلمه چدنی لعاب‌دار وون مارت مدل Heritage Blush',
    englishModel: 'Woon Mart Cast Iron Dutch Oven',
    brandName: 'Woon Mart',
    categoryId: 'cookware',
    categoryLabel: 'قابلمه و پخت‌وپز',
    image: castIronDutchOvenImg,
    gallery: [castIronDutchOvenImg, graniteCookwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'قابلمه چدنی سنگین با لعاب مات صورتی پودری، دستگیره درپوش برنجی و مناسب فر و پخت آرام.',
    fullDescription:
      'قابلمه چدنی Heritage حرارت را ساعت‌ها در خود نگه می‌دارد و برای پخت خورش‌های اصیل ایرانی، نان خانگی و سرو مستقیم روی میز غذا گزینه‌ای بی‌نقص است.',
    variants: [
      {
        id: 'dutch-24-blush',
        label: 'صورتی چرک مات · ۲۴ سانتی‌متر',
        colorName: 'صورتی چرک مات',
        colorHex: '#c9939d',
        optionGroupLabel: 'قطر و گنجایش',
        optionValue: '۲۴ سانتی‌متر · ۴.۲ لیتر',
        price: 4950000,
        originalPrice: 5600000,
        stock: 7,
        image: castIronDutchOvenImg,
      },
      {
        id: 'dutch-28-cream',
        label: 'کرم صدفی · ۲۸ سانتی‌متر',
        colorName: 'کرم صدفی',
        colorHex: '#ede6dc',
        optionGroupLabel: 'قطر و گنجایش',
        optionValue: '۲۸ سانتی‌متر · ۶.۳ لیتر',
        price: 5850000,
        stock: 5,
        image: castIronDutchOvenImg,
      },
    ],
    specs: [
      { label: 'متریال', value: 'چدن ضخیم با سه لایه لعاب مقاوم (نمونه)' },
      { label: 'تحمل دمایی در فر', value: 'تا ۲۶۰ درجه سانتی‌گراد همراه با درپوش' },
      { label: 'جنس دستگیره درپوش', value: 'استیل با آبکاری برنجی مقاوم در برابر حرارت' },
    ],
    faqs: [
      {
        question: 'آیا این قابلمه روی اجاق القایی (اینداکشن) کار می‌کند؟',
        answer: 'بله، ساختار چدنی کف ظرف با انواع اجاق گازی، برقی، القایی و داخل فر سازگار است.',
      },
    ],
  },
  {
    id: 'woon-espresso-kettle-duo',
    title: 'ست اسپرسوساز و کتری برقی گردن‌غازی رزگلد وون مارت',
    englishModel: 'Woon Mart Barista Duo Matte',
    brandName: 'Woon Mart',
    categoryId: 'appliances',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: espressoKettleImg,
    gallery: [espressoKettleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ترکیب کتری برقی دما-تنظیم و اسپرسوساز ۱۵ بار با بدنه ذغالی مات و جزئیات رزگلد.',
    fullDescription:
      'این ست نمونه برای علاقه‌مندان به قهوه و دمنوش و ساخت یک کافه‌بار شیک در آشپزخانه طراحی شده است؛ رنگ ذغالی و رزگلد هماهنگی زیبایی با کابینت‌های مدرن و کلاسیک ایجاد می‌کند.',
    variants: [
      {
        id: 'barista-full-duo',
        label: 'مشکی مات و رزگلد · پکیج دو دستگاه',
        colorName: 'مشکی مات و رزگلد',
        colorHex: '#2c2c30',
        optionGroupLabel: 'انتخاب پکیج',
        optionValue: 'اسپرسوساز + کتری برقی دیجیتال',
        price: 14800000,
        originalPrice: 16500000,
        stock: 6,
        image: espressoKettleImg,
      },
      {
        id: 'barista-kettle-only',
        label: 'مشکی مات و رزگلد · فقط کتری برقی',
        colorName: 'مشکی مات و رزگلد',
        colorHex: '#3f3f46',
        optionGroupLabel: 'انتخاب پکیج',
        optionValue: 'کتری گردن‌غازی ۹۰۰ میلی‌لیتر',
        price: 4350000,
        stock: 13,
        image: espressoKettleImg,
      },
    ],
    specs: [
      { label: 'فشار بخار اسپرسوساز', value: '۱۵ بار همراه با نازل بخار کف شیر (نمونه)' },
      { label: 'ظرفیت کتری', value: '۹۰۰ میلی‌لیتر با نمایشگر دمای دقیق روی پایه' },
      { label: 'توان گرمایشی', value: 'کتری ۱۲۰۰ وات · اسپرسوساز ۱۳۵۰ وات' },
    ],
    faqs: [
      {
        question: 'آیا امکان خرید کتری برقی به‌صورت تکی وجود دارد؟',
        answer: 'بله، در بخش انتخاب پکیج می‌توانید گزینه «فقط کتری برقی» را انتخاب کنید.',
      },
    ],
  },
  {
    id: 'woon-cutlery-24pc',
    title: 'سرویس قاشق و چنگال ۲۴ پارچه استیل رزگلد و دسته مشکی',
    englishModel: 'Woon Mart Matte Cutlery 24pc',
    brandName: 'Woon Mart',
    categoryId: 'dinnerware',
    categoryLabel: 'ظروف چینی و غذاخوری',
    image: cutleryGoldSvg,
    gallery: [cutleryGoldSvg, porcelainDinnerwareImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'سرویس ۶ نفره قاشق، چنگال، کارد و قاشق چای‌خوری با استیل ضدزنگ و بسته‌بندی کادویی شیک.',
    fullDescription:
      'سرویس ۲۴ پارچه نمونه با روکش تیتانیوم رزگلد و دسته‌های خوش‌دست مات، مکمل ایده‌آل سرویس‌های چینی دورطلا روی میز شام و جهیزیه است.',
    variants: [
      {
        id: 'cutlery-rosegold-black',
        label: 'رزگلد / دسته مشکی · ۲۴ پارچه',
        colorName: 'رزگلد و مشکی',
        colorHex: '#c99663',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲۴ پارچه (۶ نفره) با جعبه چوبی',
        price: 3450000,
        originalPrice: 3950000,
        stock: 15,
        image: cutleryGoldSvg,
      },
      {
        id: 'cutlery-full-gold',
        label: 'طلایی یکدست · ۲۴ پارچه',
        colorName: 'طلایی براق',
        colorHex: '#d4af37',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۲۴ پارچه (۶ نفره) با جعبه کادویی',
        price: 3650000,
        stock: 9,
        image: cutleryGoldSvg,
      },
    ],
    specs: [
      { label: 'جنس تیغه و بدنه', value: 'استیل ۱۸/۱۰ ضدزنگ با روکش PVD (نمونه)' },
      { label: 'تعداد اقلام', value: '۶ قاشق، ۶ چنگال، ۶ کارد غذاخوری، ۶ قاشق دسر' },
      { label: 'ضخامت', value: '۳ میلی‌متر استاندارد خوش‌وزن' },
    ],
    faqs: [],
  },
  {
    id: 'woon-airfryer-6l',
    title: 'هواپز دیجیتال ۶ لیتری سبد سرامیکی وون مارت',
    englishModel: 'Woon Mart AirCrisp 6L Ceramic',
    brandName: 'Woon Mart',
    categoryId: 'appliances',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: airfryerCeramicSvg,
    gallery: [airfryerCeramicSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'سرخ‌کن بدون روغن با پنل لمسی، سبد نچسب سرامیکی و ۸ برنامه پخت پیش‌فرض.',
    fullDescription:
      'هواپز ۶ لیتری نمونه با گردش هوای داغ ۳۶۰ درجه و طراحی جمع‌وجور مشکی و طلایی، پخت سریع و کم‌روغن غذاهای روزمره را برای خانواده‌ها ساده می‌کند.',
    variants: [
      {
        id: 'airfryer-6l-std',
        label: 'مشکی مات و طلایی · ۶ لیتر',
        colorName: 'مشکی مات',
        colorHex: '#1e1e22',
        optionGroupLabel: 'ظرفیت مخزن',
        optionValue: '۶ لیتر (مناسب ۴ تا ۶ نفر)',
        price: 6750000,
        originalPrice: 7500000,
        stock: 10,
        image: airfryerCeramicSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت سبد', value: '۶ لیتر با روکش سرامیکی قابل شست‌وشو (نمونه)' },
      { label: 'توان مصرفی', value: '۱۷۰۰ وات با محدوده دمایی ۸۰ تا ۲۰۰ درجه' },
      { label: 'صفحه‌نمایش', value: 'لمسی دیجیتال با تایمر ۶۰ دقیقه‌ای' },
    ],
    faqs: [
      {
        question: 'آیا سبد داخلی در ماشین ظرف‌شویی قابل شست‌وشو است؟',
        answer: 'بله، سبد و توری جداشونده آن با پوشش سرامیکی به‌راحتی تمیز می‌شوند.',
      },
    ],
  },
  {
    id: 'woon-spice-bamboo-set',
    title: 'ست جاادویه سرامیکی سه‌تایی با استند چوب بامبو',
    englishModel: 'Woon Mart Trio Spice Set',
    brandName: 'Woon Mart',
    categoryId: 'trousseau',
    categoryLabel: 'ملزومات جهیزیه',
    image: spiceJarSetSvg,
    gallery: [spiceJarSetSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'سه عدد بانکه سرامیکی در رنگ‌های صورتی پودری، سفید و ذغالی همراه با درپوش و سینی بامبو.',
    fullDescription:
      'یکی از کاربردی‌ترین اقلام روی کانتر آشپزخانه و جهیزیه برای نگهداری چای، قهوه، شکر و ادویه‌ها با درپوش چوبی واشر‌دار که تازگی محتویات را حفظ می‌کند.',
    variants: [
      {
        id: 'spice-trio-mix',
        label: 'ترکیب سه‌رنگ برند وون مارت',
        colorName: 'صورتی، سفید و ذغالی',
        colorHex: '#e6bac5',
        optionGroupLabel: 'ابعاد',
        optionValue: '۳ بانکه ۵۰۰ میلی‌لیتری + پایه بامبو',
        price: 1450000,
        originalPrice: 1750000,
        stock: 18,
        image: spiceJarSetSvg,
      },
    ],
    specs: [
      { label: 'جنس بانکه‌ها', value: 'سرامیک لعاب‌دار ضخیم (نمونه)' },
      { label: 'جنس درپوش و پایه', value: 'چوب بامبو طبیعی با واشر سیلیکونی' },
      { label: 'تعداد قاشق', value: '۳ عدد قاشق سرامیکی هماهنگ' },
    ],
    faqs: [],
  },
  {
    id: 'woon-crystal-carafe-set',
    title: 'ست پارچ و ۶ لیوان کریستال لب‌طلا مدل Isfahan',
    englishModel: 'Woon Mart Crystal Carafe 7pc',
    brandName: 'Woon Mart',
    categoryId: 'serving',
    categoryLabel: 'لوازم پذیرایی و سرو',
    image: crystalGobletSvg,
    gallery: [crystalGobletSvg, servingTeaSetImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'پارچ کریستالی تراش‌خورده با ۶ عدد جام پایه کوتاه و حاشیه ظریف طلایی.',
    fullDescription:
      'طراحی شیاردار کلاسیک در کنار درخشش کریستال شفاف، این سرویس ۷ پارچه را به انتخابی شاخص برای سرو نوشیدنی در مهمانی‌ها و میز شام تبدیل می‌کند.',
    variants: [
      {
        id: 'crystal-7pc-gold',
        label: 'شفاف لب‌طلا · ۷ پارچه',
        colorName: 'کریستال شفاف لب‌طلا',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'اقلام سرویس',
        optionValue: '۱ پارچ ۱.۳ لیتری + ۶ لیوان',
        price: 3850000,
        stock: 9,
        image: crystalGobletSvg,
      },
    ],
    specs: [
      { label: 'جنس', value: 'کریستال بدون سرب با شفافیت بالا (نمونه)' },
      { label: 'گنجایش پارچ', value: '۱۳۰۰ میلی‌لیتر' },
      { label: 'اقلام همراه', value: '۶ عدد لیوان ۳۲۰ میلی‌لیتری' },
    ],
    faqs: [],
  },
  {
    id: 'woon-trousseau-starter-pack',
    title: 'پکیج منتخب جهیزیه آشپزخانه وون مارت (ست هماهنگ عروس)',
    englishModel: 'Woon Mart Bridal Trousseau Curated Box',
    brandName: 'Woon Mart',
    categoryId: 'trousseau',
    categoryLabel: 'ملزومات جهیزیه',
    image: bridalTrousseauSvg,
    gallery: [bridalTrousseauSvg, graniteCookwareImg, porcelainDinnerwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پکیج جهیزیه',
    shortDescription:
      'مجموعه منتخب جهیزیه شامل سرویس قابلمه ۱۰ پارچه، سرویس چینی ۳۰ پارچه و ست جاادویه هماهنگ.',
    fullDescription:
      'برای زوج‌های جوان و عروس‌خانم‌هایی که به دنبال چیدمانی یکدست، شیک و بدون دغدغه در اصفهان هستند، پکیج نمونه جهیزیه وون مارت اقلام اصلی پخت‌وپز و پذیرایی را در یک ست هماهنگ گردآوری کرده است.',
    variants: [
      {
        id: 'trousseau-essential',
        label: 'پکیج پایه جهیزیه (قابلمه + چینی + جاادویه)',
        colorName: 'صورتی پودری و کرم',
        colorHex: '#f2b8c6',
        optionGroupLabel: 'سطح پکیج',
        optionValue: '۴۳ پارچه منتخب (۶ نفره)',
        price: 16900000,
        originalPrice: 18800000,
        stock: 5,
        image: bridalTrousseauSvg,
      },
      {
        id: 'trousseau-deluxe',
        label: 'پکیج کامل پذیرایی و پخت‌وپز (همراه قاشق و ست چای)',
        colorName: 'سفید، کرم و طلایی',
        colorHex: '#d4a373',
        optionGroupLabel: 'سطح پکیج',
        optionValue: '۷۴ پارچه کامل جهیزیه',
        price: 24900000,
        originalPrice: 27800000,
        stock: 3,
        image: bridalTrousseauSvg,
      },
    ],
    specs: [
      { label: 'هماهنگی رنگی', value: 'تم صورتی پودری، کرم صدفی و جزئیات طلایی شامپاینی' },
      { label: 'محتوای پکیج پایه', value: 'سرویس قابلمه ۱۰ پارچه + سرویس چینی ۳۰ پارچه + ست جاادویه ۳ پارچه' },
      { label: 'مناسب برای', value: 'جهیزیه زوج‌های جوان و هدیه منزل نو' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب رنگ قابلمه در پکیج جهیزیه وجود دارد؟',
        answer:
          'در نسخه واقعی فروشگاه امکان تغییر ترکیب رنگ قابلمه بین صورتی پودری و کرم صدفی پیش از ارسال وجود دارد.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}

import React from 'react';
import Link from 'next/link';
import { Language, COMMON_TEXTS } from '@/lib/content';
import { CORPORATE_CONTENT } from '@/lib/corporate-data';
import { HOME_CONTENT } from '@/lib/home-data';
import { safeAssetSrc } from '@/lib/utils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DirectionSync from '@/components/DirectionSync';
import LightboxGallery, { GalleryItem } from '@/components/LightboxGallery';
import OnlineOrderForm from '@/components/OnlineOrderForm';
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Building,
  FileText,
} from 'lucide-react';

export interface CorporatePageProps {
  pageType:
    | 'about-us'
    | 'company-resume'
    | 'company-vision'
    | 'export'
    | 'hse'
    | 'message-of-ceo'
    | 'research-and-development'
    | 'knowledge-based'
    | 'events'
    | 'statues'
    | 'gallery'
    | 'memberships'
    | 'contact-arak'
    | 'contact-tehran'
    | 'contact-factory'
    | 'online-ordering'
    | 'products-overview';
  lang: Language;
}

const SECTION_IMAGES: Record<string, string> = {
  'about-us': '/wp-content/uploads/2026/06/درباره-ما-نهایی-scaled.jpg',
  'company-resume': '/wp-content/uploads/2026/07/رزومه-شرکت.jpg',
  'company-vision': '/wp-content/uploads/2026/08/چشم-انداز-جدید-نهایی.jpg',
  export: '/wp-content/uploads/2026/08/صادرات.jpg',
  hse: '/wp-content/uploads/2026/06/عکس-ایمنی-نهایی-سایت-1024x683.jpg',
  'message-of-ceo': '/wp-content/uploads/2025/09/modir_photo.jpg',
  'research-and-development': '/wp-content/uploads/2026/06/پروانه-تحقوق-و-توسعه-scaled.jpg',
  'knowledge-based': '/wp-content/uploads/2026/09/دانش-بنیان.jpg',
};

const LABELS: Record<
  Language,
  {
    home: string;
    intro: string;
    certs: string;
    contact: string;
    events: string;
    statues: string;
    gallery: string;
    memberships: string;
    arakOffice: string;
    tehranOffice: string;
    factoryTitle: string;
    statuesIntro: string;
    galleryIntro: string;
    orderSubtitle: string;
    addressLabel: string;
    postalLabel: string;
    phoneLabel: string;
    officialEmails: string;
    ceoTitle: string;
    ceoSubtitle: string;
    membershipsList: { title: string; desc: string }[];
  }
> = {
  fa: {
    home: 'خانه',
    intro: 'معرفی شرکت',
    certs: 'گواهینامه‌ها و افتخارات',
    contact: 'تماس با ما',
    events: 'رویدادها و نمایشگاه‌ها',
    statues: 'تندیس‌ها و تقدیرنامه‌ها',
    gallery: 'گالری تصاویر',
    memberships: 'عضویت‌ها و تشکل‌ها',
    arakOffice: 'دفتر مرکزی ۱ (اراک)',
    tehranOffice: 'دفتر مرکزی ۲ (تهران)',
    factoryTitle: 'کارخانه و مجتمع تولیدی',
    statuesIntro:
      'بخشی از تندیس‌ها، افتخارات، لوح‌های سپاس و گواهینامه‌های رسمی اعطا شده به شرکت صنایع شیمیایی اکسیر پویان از سوی مراجع ملی و بین‌المللی:',
    galleryIntro:
      'تصاویر هوایی و میدانی از مجتمع کارخانجات، خطوط تولید، راکتورها و آزمایشگاه کنترل کیفیت اکسیر پویان:',
    orderSubtitle:
      'جهت ثبت پیش‌سفارش مواد شیمیایی و حلال‌های صنعتی، لطفاً فرم زیر را تکمیل نمایید.',
    addressLabel: 'آدرس:',
    postalLabel: 'کد پستی:',
    phoneLabel: 'تلفن:',
    officialEmails: 'پست‌های الکترونیکی واحدها',
    ceoTitle: 'پیام مدیرعامل شرکت اکسیر پویان',
    ceoSubtitle: 'مدیریت عامل و هیئت مدیره',
    membershipsList: [
      {
        title: 'اتحادیه صادرکنندگان فرآورده‌های نفت، گاز و پتروشیمی ایران (OPEX)',
        desc: 'عضو فعال و دارای رتبه صادراتی در اتحادیه صادرکنندگان فرآورده‌های نفتی و پتروشیمی.',
      },
      {
        title: 'اتاق بازرگانی مشترک ایران و عراق',
        desc: 'عضو رسمی و صادرکننده مستمر انواع حلال‌های آلی و مشتقات هیدروکربنی به کشور عراق.',
      },
      {
        title: 'اتاق بازرگانی مشترک ایران و افغانستان',
        desc: 'عضو رسمی اتاق مشترک و صادرکننده تخصصی حلال‌های صنعتی و فرآورده‌های پالایشگاهی.',
      },
    ],
  },
  'fa-af': {
    home: 'صفحه اصلی',
    intro: 'معرفی شرکت',
    certs: 'تصدیق‌نامه‌ها و افتخارات',
    contact: 'تماس با ما',
    events: 'رویدادها و نمایشگاه‌های تجارتی',
    statues: 'تندیس‌ها و تقدیرنامه‌ها',
    gallery: 'گالری تصاویر',
    memberships: 'عضویت‌ها و اتاق‌های تجارت',
    arakOffice: 'دفتر مرکزی ۱ (اراک)',
    tehranOffice: 'دفتر مرکزی ۲ (تهران)',
    factoryTitle: 'فابریکه و مجتمع تولیدی',
    statuesIntro:
      'بخشی از تندیس‌ها، لوح‌های تقدیر و تصدیق‌نامه‌های رسمی که به شرکت صنایع کیمیاوی اکسیر پویان از سوی نهادهای ملی و بین‌المللی اعطا گردیده است:',
    galleryIntro:
      'تصاویر میدانی از مجتمع فابریکه‌ها، خطوط تولید، راکتورها، لابراتوار کنترول کیفیت و ناوگان انتقال اکسیر پویان:',
    orderSubtitle:
      'برای ثبت فرمایش آنلاین مواد کیمیاوی و حلال‌های صنعتی جهت صادرات به هرات، کابل و سایر ولایات، لطفاً فورم ذیل را خانه پری نمایید.',
    addressLabel: 'آدرس:',
    postalLabel: 'کود پستی:',
    phoneLabel: 'تلفون:',
    officialEmails: 'ایمیل‌های رسمی بخش‌ها',
    ceoTitle: 'پیام رئیس عمومی شرکت اکسیر پویان',
    ceoSubtitle: 'مدیریت عامل و هیئت مدیره',
    membershipsList: [
      {
        title: 'اتحادیه صادرکنندگان فرآورده‌های نفت، گاز و پتروشیمی (OPEX)',
        desc: 'عضو فعال و دارای رتبه برتر صادراتی در اتحادیه صادرکنندگان محصولات کیمیاوی و پتروشیمی.',
      },
      {
        title: 'اتاق تجارت مشترک ایران و افغانستان',
        desc: 'عضو رسمی اتاق مشترک و اکمال‌کننده مستقیم حلال‌های صنعتی و تیل‌افزودنی‌ها برای بازار هرات و کابل.',
      },
      {
        title: 'اتاق تجارت مشترک ایران و عراق',
        desc: 'عضو رسمی و صادرکننده مستمر انواع حلال‌های عضوی و مشتقات هیدروکاربنی.',
      },
    ],
  },
  tg: {
    home: 'Саҳифаи асосӣ',
    intro: 'Муаррифии ширкат',
    certs: 'Сертификатҳо ва ифтихорот',
    contact: 'Тамос бо мо',
    events: 'Чорабиниҳо ва намоишгоҳҳо',
    statues: 'Ҷоизаҳо ва сипосномаҳо',
    gallery: 'Аксҳо',
    memberships: 'Узвият дар ассотсиатсияҳо',
    arakOffice: 'Дафтари марказӣ 1 (Арак)',
    tehranOffice: 'Дафтари марказӣ 2 (Теҳрон)',
    factoryTitle: 'Корхона ва маҷмааи истеҳсолӣ',
    statuesIntro:
      'Ҷоизаҳои миллӣ, сипосномаҳо ва сертификатҳои расмии ба ширкати саноати кимиёвии Эксир Пӯён додашуда:',
    galleryIntro:
      'Намоишгоҳи аксҳои маҷмааи корхонаҳо, хатҳои истеҳсолӣ, озмоишгоҳи назорати сифат ва нақлиёти боркаш:',
    orderSubtitle:
      'Лутфан барои дархости маҳсулоти кимиёвӣ, шиносномаи сифат ва нархномаи содиротӣ ба Тоҷикистон ва Осиёи Марказӣ варақаи зерро пур кунед.',
    addressLabel: 'Суроға:',
    postalLabel: 'Индекси почта:',
    phoneLabel: 'Телефон:',
    officialEmails: 'Почтаи электронии расмии шӯъбаҳо',
    ceoTitle: 'Паёми директори генералӣ – Эксир Пӯён',
    ceoSubtitle: 'Директори генералӣ ва Шӯрои мудирон',
    membershipsList: [
      {
        title: 'Иттиҳодияи содиркунандагони нафт, газ ва нафту кимиё (OPEX)',
        desc: 'Узви фаъол ва содиркунандаи беҳтарин дар иттиҳодияи миллии содиркунандагони маҳсулоти нафту кимиё.',
      },
      {
        title: 'Палатаи савдо ва саноати муштарак',
        desc: 'Узви расмӣ ва таъминкунандаи мунтазами ҳалкунандаҳои органикӣ ва маҳсулоти коркарди нафт.',
      },
      {
        title: 'Ассотсиатсияи содиркунандагони маҳсулоти кимиёвӣ',
        desc: 'Узви расмӣ ва шарики боэътимод дар содирот ба кишварҳои Осиёи Марказӣ ва ИДМ.',
      },
    ],
  },
  uz: {
    home: 'Bosh sahifa',
    intro: 'Kompaniya haqida',
    certs: 'Sertifikatlar va mukofotlar',
    contact: 'Aloqa',
    events: 'Tadbirlar va koʻrgazmalar',
    statues: 'Mukofotlar va faxriy yorliqlar',
    gallery: 'Fotogalereya',
    memberships: 'Aʼzolik va uyushmalar',
    arakOffice: 'Bosh ofis 1 (Arak)',
    tehranOffice: 'Bosh ofis 2 (Tehron)',
    factoryTitle: 'Zavod va ishlab chiqarish majmuasi',
    statuesIntro:
      'Exir Pouyan kimyo ishlab chiqarish kompaniyasiga milliy va xalqaro tashkilotlar tomonidan berilgan mukofotlar va rasmiy sertifikatlar:',
    galleryIntro:
      'Ishlab chiqarish majmuamiz, rektifikatsiya minoralari, sifat nazorati laboratoriyasi va logistika parkidan suratlar:',
    orderSubtitle:
      'Oʻzbekiston va Markaziy Osiyoga eksport uchun kimyoviy erituvchilar narxi va texnik pasportini olish uchun quyidagi shaklni toʻldiring.',
    addressLabel: 'Manzil:',
    postalLabel: 'Pochta indeksi:',
    phoneLabel: 'Telefon:',
    officialEmails: 'Boʻlimlarning rasmiy elektron pochtalari',
    ceoTitle: 'Bosh direktor murojaati – Exir Pouyan',
    ceoSubtitle: 'Bosh direktor va Direktorlar kengashi',
    membershipsList: [
      {
        title: 'Neft, gaz va neft-kimyo eksportchilari uyushmasi (OPEX)',
        desc: 'Neft-kimyo mahsulotlari eksportchilari milliy uyushmasining faol aʼzosi va yetakchi eksportchisi.',
      },
      {
        title: 'Qoʻshma Savdo-sanoat palatasi',
        desc: 'Rasmiy aʼzo va Markaziy Osiyo bozoriga organik erituvchilar hamda uglevodorodlar yetkazib beruvchisi.',
      },
      {
        title: 'Sanoat kimyoviy mahsulotlari eksportchilari assotsiatsiyasi',
        desc: 'Mintaqaviy bozorlarga barqaror yuk tashish va eksport hamkori.',
      },
    ],
  },
  en: {
    home: 'Home',
    intro: 'Introduction',
    certs: 'Certificates & Honors',
    contact: 'Contact Us',
    events: 'Events & Exhibitions',
    statues: 'Statues & Awards',
    gallery: 'Photo Gallery',
    memberships: 'Memberships & Affiliations',
    arakOffice: 'Head Office 1 (Arak)',
    tehranOffice: 'Head Office 2 (Tehran)',
    factoryTitle: 'Factory & Production Complex',
    statuesIntro:
      'National awards, statues, honorary plaques, and official certifications granted to Exir Pouyan Chemical Manufacturing Company:',
    galleryIntro:
      'Photographic showcase of our industrial complex, continuous distillation columns, R&D laboratory, and logistics fleet:',
    orderSubtitle:
      'Please complete the inquiry form below to request product availability, specifications, or bulk pricing.',
    addressLabel: 'Address:',
    postalLabel: 'Postal Code:',
    phoneLabel: 'Phone:',
    officialEmails: 'Official Department Emails',
    ceoTitle: 'CEO Message – Exir Pouyan',
    ceoSubtitle: 'Chief Executive Officer & Board of Directors',
    membershipsList: [
      {
        title: 'Union of Oil, Gas & Petrochemical Exporters (OPEX)',
        desc: 'Active member and recognized top exporter in the National Union of Oil, Gas and Petrochemical Exporters.',
      },
      {
        title: 'Iran-Iraq Joint Chamber of Commerce',
        desc: 'Official member and steady bulk supplier of organic ester solvents and hydrocarbon distillates to Iraq.',
      },
      {
        title: 'Iran-Afghanistan Joint Chamber of Commerce',
        desc: 'Official member and major exporter of industrial solvents and fuel additives.',
      },
    ],
  },
  tr: {
    home: 'Anasayfa',
    intro: 'Şirket Tanıtımı',
    certs: 'Sertifikalar ve Ödüller',
    contact: 'Bize Ulaşın',
    events: 'Etkinlikler ve Fuarlar',
    statues: 'Ödüller ve Takdirnameler',
    gallery: 'Fotoğraf Galerisi',
    memberships: 'Üyelikler ve Kuruluşlar',
    arakOffice: 'Merkez Ofis 1 (Arak)',
    tehranOffice: 'Merkez Ofis 2 (Tahran)',
    factoryTitle: 'Fabrika ve Üretim Tesisi',
    statuesIntro:
      'Exir Pouyan Kimya İmalat Şirketine ulusal ve uluslararası kurumlar tarafından verilen resmi ödül, plaket ve sertifikalar:',
    galleryIntro:
      'Üretim tesislerimiz, damıtma kulelerimiz, Ar-Ge laboratuvarımız ve lojistik filomuzdan görüntüler:',
    orderSubtitle:
      'Kimyasal çözücü talepleriniz ve fiyat teklifi almak için aşağıdaki çevrimiçi sipariş formunu doldurun.',
    addressLabel: 'Adres:',
    postalLabel: 'Posta Kodu:',
    phoneLabel: 'Telefon:',
    officialEmails: 'Resmi Departman E-postaları',
    ceoTitle: 'CEO Mesajı – Exir Pouyan',
    ceoSubtitle: 'Genel Müdür ve Yönetim Kurulu',
    membershipsList: [
      {
        title: 'Petrol, Gaz ve Petrokimya İhracatçıları Birliği (OPEX)',
        desc: 'Petrol ve petrokimya ürünleri ihracatçıları birliğinde aktif ve öncü üye.',
      },
      {
        title: 'İran-Irak Ortak Ticaret Odası',
        desc: 'Resmi üye ve bölge pazarına düzenli organik solvent ve hidrokarbon tedarikçisi.',
      },
      {
        title: 'İran-Afganistan Ortak Ticaret Odası',
        desc: 'Resmi üye ve endüstriyel çözücü ihracatçısı.',
      },
    ],
  },
  ru: {
    home: 'Главная',
    intro: 'О компании',
    certs: 'Сертификаты и награды',
    contact: 'Контакты',
    events: 'События и выставки',
    statues: 'Награды и дипломы',
    gallery: 'Фотогалерея',
    memberships: 'Членство в ассоциациях',
    arakOffice: 'Головной офис 1 (Арак)',
    tehranOffice: 'Головной офис 2 (Тегеран)',
    factoryTitle: 'Завод и производственный комплекс',
    statuesIntro:
      'Национальные награды, почетные грамоты и официальные сертификаты, присужденные компании Exir Pouyan:',
    galleryIntro:
      'Фотогалерея нашего производственного комплекса, ректификационных колонн, лаборатории контроля качества и автопарка:',
    orderSubtitle:
      'Пожалуйста, заполните форму ниже для запроса наличия продукции, паспортов качества и условий поставки.',
    addressLabel: 'Адрес:',
    postalLabel: 'Почтовый индекс:',
    phoneLabel: 'Телефон:',
    officialEmails: 'Официальные электронные адреса отделов',
    ceoTitle: 'Обращение генерального директора',
    ceoSubtitle: 'Генеральный директор и Совет директоров',
    membershipsList: [
      {
        title: 'Союз экспортеров нефти, газа и нефтехимии (OPEX)',
        desc: 'Активный участник и дипломант союза экспортеров нефтехимической продукции.',
      },
      {
        title: 'Совместная торгово-промышленная палата Иран-Ирак',
        desc: 'Официальный член палаты и стабильный экспортер растворителей и углеводородов.',
      },
      {
        title: 'Совместная торгово-промышленная палата Иран-Афганистан',
        desc: 'Официальный член и поставщик промышленных растворителей.',
      },
    ],
  },
  ar: {
    home: 'الرئيسية',
    intro: 'التعريف بالشركة',
    certs: 'الشهادات والجوائز',
    contact: 'اتصل بنا',
    events: 'الفعاليات والمعارض',
    statues: 'التماثيل والتقديرات',
    gallery: 'معرض الصور',
    memberships: 'العضويات والغرف التجارية',
    arakOffice: 'المكتب الرئيسي 1 (أراك)',
    tehranOffice: 'المكتب الرئيسي 2 (طهران)',
    factoryTitle: 'المصنع والمجمع الإنتاجي',
    statuesIntro:
      'مجموعة من الجوائز والتماثيل وشهادات التقدير الرسمية الممنوحة لشركة إكسير بويان من الهيئات الوطنية والدولية:',
    galleryIntro:
      'صور ميدانية لمجمع المصانع وأبراج التقطير ومختبرات مراقبة الجودة وأسطول النقل:',
    orderSubtitle:
      'يرجى تعبئة نموذج الطلب أدناه للاستفسار عن الأسعار والمواصفات الفنية والكميات المتاحة.',
    addressLabel: 'العنوان:',
    postalLabel: 'الرمز البريدي:',
    phoneLabel: 'الهاتف:',
    officialEmails: 'عناوين البريد الإلكتروني الرسمية للأقسام',
    ceoTitle: 'رسالة الرئيس التنفيذي – إكسير بويان',
    ceoSubtitle: 'الرئيس التنفيذي ومجلس الإدارة',
    membershipsList: [
      {
        title: 'اتحاد مصدري النفط والغاز والبتروكيماويات (OPEX)',
        desc: 'عضو فاعل ومصدّر معتمد في اتحاد مصدري المنتجات النفطية والبتروكيماوية.',
      },
      {
        title: 'الغرفة التجارية المشتركة الإيرانية العراقية',
        desc: 'عضو رسمي ومورد رئيسي للمذيبات العضوية والمشتقات الهيدروكربونية إلى السوق العراقية.',
      },
      {
        title: 'الغرفة التجارية المشتركة الإيرانية الأفغانية',
        desc: 'عضو رسمي ومصدّر متخصص للمذيبات الصناعية ومعززات الوقود.',
      },
    ],
  },
};

export default function CorporatePageContent({ pageType, lang }: CorporatePageProps) {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const labels = LABELS[lang] || LABELS.fa;
  const home = HOME_CONTENT[lang] || HOME_CONTENT.fa;
  const prefix = `/${lang}`;
  const isRtl = home.dir === 'rtl';
  const Chevron = isRtl ? ChevronLeft : ChevronRight;
  const isPersian = lang === 'fa' || lang === 'fa-af';

  const corporateEntry = CORPORATE_CONTENT[pageType]?.[lang] || CORPORATE_CONTENT[pageType]?.fa;

  const galleryItems: GalleryItem[] = [
    {
      src: '/wp-content/uploads/2026/06/درباره-ما-نهایی-scaled.jpg',
      title: isPersian
        ? 'نمای کلی کارخانه اکسیر پویان'
        : lang === 'tg'
        ? 'Намои умумии корхонаи Эксир Пӯён'
        : lang === 'uz'
        ? 'Exir Pouyan sanoat majmuasining umumiy koʻrinishi'
        : 'Exir Pouyan Industrial Complex',
      subtitle: isPersian
        ? 'شهرک صنعتی شماره ۲ اراک'
        : lang === 'tg'
        ? 'Минтақаи саноатии №2 Арак'
        : lang === 'uz'
        ? 'Arak 2-sonli sanoat zonasi'
        : 'Industrial Zone No. 2, Arak',
    },
    {
      src: '/wp-content/uploads/2026/10/جایگزین-آزمایشگاه-آ-scaled.jpg',
      title: isPersian
        ? 'آزمایشگاه تخصصی کنترل کیفیت و R&D'
        : lang === 'tg'
        ? 'Озмоишгоҳи назорати сифат ва R&D'
        : lang === 'uz'
        ? 'Sifat nazorati va R&D laboratoriyasi'
        : 'Advanced Quality Control & R&D Laboratory',
      subtitle: isPersian
        ? 'همکار اداره کل استاندارد'
        : lang === 'tg'
        ? 'Аккредитатсияи стандарти миллӣ'
        : lang === 'uz'
        ? 'Milliy standart akkreditatsiyasiga ega'
        : 'National Standard Accredited',
    },
    {
      src: '/wp-content/uploads/2026/11/نهایی-سایت2-scaled.jpg',
      title: isPersian
        ? 'برج‌های تقطیر پیوسته و مخازن ذخیره‌سازی'
        : lang === 'tg'
        ? 'Бурҷҳои дистиллятсияи муттасил ва зарфҳои нигоҳдорӣ'
        : lang === 'uz'
        ? 'Uzluksiz distillash minoralari va saqlash tanklari'
        : 'Continuous Distillation Towers & Storage Tanks',
      subtitle: isPersian
        ? 'ظرفیت سالیانه بیش از ۲۰۰,۰۰۰ تن'
        : lang === 'tg'
        ? 'Иқтидори солона беш аз 200,000 тонна'
        : lang === 'uz'
        ? 'Yillik quvvati 200 000 tonnadan ortiq'
        : 'Capacity > 200,000 Tons/Year',
    },
    {
      src: '/wp-content/uploads/2026/10/آزمایشگاه-زیر-بالن-scaled.jpg',
      title: isPersian
        ? 'تجهیزات تست و آنالیز دستگاهی GC'
        : lang === 'tg'
        ? 'Таҷҳизоти таҳлили хроматографияи газӣ (GC)'
        : lang === 'uz'
        ? 'Gaz xromatografiyasi (GC) tahlil uskunalari'
        : 'Gas Chromatography & Spectrophotometry Units',
      subtitle: isPersian
        ? 'سنجش خلوص شیمیایی حلال‌ها'
        : lang === 'tg'
        ? 'Таҳлили тозагии кимиёвии ҳалкунандаҳо'
        : lang === 'uz'
        ? 'Erituvchilarning kimyoviy tozaligini tahlil qilish'
        : 'Solvent Purity Analysis',
    },
    {
      src: '/wp-content/uploads/2022/02/exirpouyan-factory-03.jpg',
      title: isPersian
        ? 'محوطه بارگیری و انتقال ناوگان تانکری'
        : lang === 'tg'
        ? 'Майдони боркунӣ ва интиқоли автосистернаҳо'
        : lang === 'uz'
        ? 'Yuklash maydoni va sisterna transporti logistikasi'
        : 'Logistics, Fleet Loading & Bulk Distribution',
      subtitle: isPersian
        ? 'صادرات به کشورهای همسایه و منطقه'
        : lang === 'tg'
        ? 'Содирот ба кишварҳои минтақа'
        : lang === 'uz'
        ? 'Mintaqaviy va xalqaro eksport'
        : 'Regional & International Exports',
    },
    {
      src: '/wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg',
      title: isPersian
        ? 'خطوط تولید و راکتورهای استری‌فیکاسیون'
        : lang === 'tg'
        ? 'Хатҳои истеҳсолӣ ва реакторҳои этерификатсия'
        : lang === 'uz'
        ? 'Eterifikatsiya reaktorlari va ishlab chiqarish liniyalari'
        : 'Esterification Reactors & Processing Lines',
      subtitle: isPersian
        ? 'تولید بوتیل استات و اتیل استات'
        : lang === 'tg'
        ? 'Истеҳсоли бутил асетат ва этил асетат'
        : lang === 'uz'
        ? 'Butil atsetat va etil atsetat sintezi'
        : 'Butyl Acetate & Ethyl Acetate Synthesis',
    },
  ];

  const statuesItems: GalleryItem[] = [
    ...home.statues.map((s) => ({
      src: s.img,
      title: s.title,
      subtitle: texts.siteTitle,
    })),
    {
      src: '/wp-content/uploads/2024/02/واحد-های-منتخب-صنعتی-و-معدنی-1403-scaled-550x400.jpg',
      title: isPersian
        ? 'واحد منتخب صنعتی و معدنی سال ۱۴۰۳'
        : lang === 'tg'
        ? 'Корхонаи беҳтарини саноатӣ ва маъдании соли 2024'
        : lang === 'uz'
        ? '2024-yilning tanlangan sanoat va konchilik korxonasi'
        : lang === 'ar'
        ? 'الوحدة الصناعية والمعدنية المختارة 1403'
        : 'Selected Industrial & Mining Unit 2024',
      subtitle: texts.siteTitle,
    },
  ];

  let pageTitle = corporateEntry?.heading || '';
  let breadcrumbParent = '';
  let breadcrumbParentHref = '';

  switch (pageType) {
    case 'about-us':
    case 'company-resume':
    case 'company-vision':
    case 'export':
    case 'hse':
    case 'message-of-ceo':
    case 'research-and-development':
      breadcrumbParent = labels.intro;
      breadcrumbParentHref = `${prefix}/introduction/about-us`;
      break;
    case 'knowledge-based':
    case 'statues':
    case 'gallery':
    case 'memberships':
      breadcrumbParent = labels.certs;
      breadcrumbParentHref = `${prefix}/certificates-and-honors/statues`;
      if (pageType === 'statues') pageTitle = labels.statues;
      if (pageType === 'gallery') pageTitle = labels.gallery;
      if (pageType === 'memberships') pageTitle = labels.memberships;
      break;
    case 'events':
      pageTitle = labels.events;
      break;
    case 'contact-arak':
      pageTitle = labels.arakOffice;
      breadcrumbParent = labels.contact;
      breadcrumbParentHref = `${prefix}/contact-us`;
      break;
    case 'contact-tehran':
      pageTitle = labels.tehranOffice;
      breadcrumbParent = labels.contact;
      breadcrumbParentHref = `${prefix}/contact-us`;
      break;
    case 'contact-factory':
      pageTitle = labels.factoryTitle;
      breadcrumbParent = labels.contact;
      breadcrumbParentHref = `${prefix}/contact-us`;
      break;
    case 'online-ordering':
      pageTitle = texts.orderOnline;
      breadcrumbParent = labels.contact;
      breadcrumbParentHref = `${prefix}/contact-us`;
      break;
    case 'products-overview':
      pageTitle = texts.productsTitle;
      break;
  }

  const isTextIntroPage = [
    'about-us',
    'company-resume',
    'company-vision',
    'export',
    'hse',
    'research-and-development',
    'knowledge-based',
  ].includes(pageType);

  const isContactPage =
    pageType === 'contact-arak' ||
    pageType === 'contact-tehran' ||
    pageType === 'contact-factory';

  return (
    <div dir={home.dir} lang={lang} className="min-h-screen bg-[#18191b] text-gray-300 flex flex-col">
      <DirectionSync lang={lang} />
      <Header lang={lang} isHome={false} />

      {/* Subheader Banner */}
      <div
        className="relative pt-36 pb-16 bg-cover bg-center border-b border-white/10"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(24, 25, 27, 0.85), rgba(24, 25, 27, 0.95)), url('/wp-content/uploads/2021/08/subheader-exirpooyan.jpg')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-xs text-gray-400 mb-4">
            <Link href={prefix || '/'} className="hover:text-[#fab207] transition-colors">
              {labels.home}
            </Link>
            {breadcrumbParent && (
              <>
                <Chevron className="w-3.5 h-3.5 text-gray-600" />
                <Link
                  href={breadcrumbParentHref}
                  className="hover:text-[#fab207] transition-colors"
                >
                  {breadcrumbParent}
                </Link>
              </>
            )}
            <Chevron className="w-3.5 h-3.5 text-gray-600" />
            <span className="text-[#fab207] font-medium">{pageTitle}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{pageTitle}</h1>
        </div>
      </div>

      {/* Main Page Body */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-14 w-full">
        {/* Intro / Corporate Information Pages */}
        {isTextIntroPage && corporateEntry && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-sm text-gray-300 leading-relaxed text-justify">
              {corporateEntry.paragraphs.slice(0, 8).map((p, idx) => {
                const isHeading = p.length < 45 && !p.includes('.');
                if (isHeading && idx === 0) return null;
                if (isHeading) {
                  return (
                    <h2 key={idx} className="text-xl font-bold text-[#fab207] pt-2">
                      {p}
                    </h2>
                  );
                }
                return <p key={idx}>{p}</p>;
              })}

              <div className="pt-4">
                <a
                  href="/pdf/catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#fab207] hover:bg-white text-[#18191b] font-bold text-xs uppercase transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>{texts.downloadCatalog}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <img
                src={safeAssetSrc(SECTION_IMAGES[pageType] || '/wp-content/uploads/2026/06/درباره-ما-نهایی-scaled.jpg')}
                alt={pageTitle}
                className="rounded border border-white/10 shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        )}

        {/* Message of CEO */}
        {pageType === 'message-of-ceo' && corporateEntry && (
          <div className="max-w-4xl mx-auto bg-[#1c1c1c] p-8 sm:p-12 rounded border border-white/10 shadow-2xl">
            <div className="flex flex-col sm:flex-row items-center gap-8 mb-8 pb-8 border-b border-white/10">
              <img
                src="/wp-content/uploads/2025/09/modir_photo.jpg"
                alt={labels.ceoTitle}
                className="w-40 h-40 object-cover rounded-full border-2 border-[#fab207] shadow-xl shrink-0"
              />
              <div>
                <h2 className="text-2xl font-extrabold text-white mb-2">
                  {corporateEntry.heading}
                </h2>
                <p className="text-sm text-[#fab207] font-semibold">
                  {labels.ceoSubtitle}
                </p>
              </div>
            </div>
            <div className="space-y-4 text-sm text-gray-300 leading-relaxed text-justify">
              {corporateEntry.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        )}

        {/* Statues & Honors */}
        {pageType === 'statues' && (
          <div className="space-y-8">
            <p className="text-sm text-gray-300 max-w-3xl leading-relaxed">
              {labels.statuesIntro}
            </p>
            <LightboxGallery items={statuesItems} />
          </div>
        )}

        {/* Image Gallery */}
        {pageType === 'gallery' && (
          <div className="space-y-8">
            <p className="text-sm text-gray-300 max-w-3xl leading-relaxed">
              {labels.galleryIntro}
            </p>
            <LightboxGallery items={galleryItems} />
          </div>
        )}

        {/* Memberships */}
        {pageType === 'memberships' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {labels.membershipsList.map((m, idx) => (
              <div
                key={idx}
                className="bg-[#1c1c1c] p-6 rounded border border-white/5 hover:border-[#fab207]/40 transition-all space-y-4"
              >
                <Building className="w-10 h-10 text-[#fab207]" />
                <h3 className="text-base font-bold text-white">{m.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Events and Exhibitions */}
        {pageType === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {home.exhibitions.map((ex, idx) => (
              <div
                key={idx}
                className="bg-[#1c1c1c] rounded overflow-hidden border border-white/5 hover:border-[#fab207]/40 transition-all"
              >
                <img
                  src={safeAssetSrc(ex.img)}
                  alt={ex.title}
                  className="w-full aspect-16/9 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#fab207] mb-2 font-mono">
                    <Calendar className="w-4 h-4" />
                    <span>{ex.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{ex.title}</h3>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact Pages with Authentic Addresses & Emails */}
        {isContactPage && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 bg-[#1c1c1c] p-8 rounded border border-white/10 space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">{pageTitle}</h2>

              {pageType === 'contact-arak' && (
                <div className="space-y-4 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#fab207] shrink-0 mt-1" />
                    <span>
                      {isPersian
                        ? 'اراک - میدان دارایی - خیابان شهید هاشمی‌نژاد - روبروی ساختمان استانداری - روبروی کوچه تبرک - جنب معاونت فرهنگی و امور جوانان - ساختمان رزیدنس - پلاک ۲۸'
                        : lang === 'tg'
                        ? 'Эрон, Арак, майдони Дороӣ, кӯчаи Шаҳид Ҳошиминажод, бинои Резиденс, хонаи 28'
                        : lang === 'uz'
                        ? 'Eron, Arak, Darayi maydoni, Shahid Hoshiminejad koʻchasi, Residence binosi, 28-uy'
                        : lang === 'ar'
                        ? 'أراك - ساحة دارايي - شارع الشهيد هاشمي نجاد - مقابل مبنى المحافظة - مبنى رزيدنس - رقم 28'
                        : 'Daryayi Square, Shahid Hasheminejad St., opposite the Governorate, Residence Building, No. 28, Arak, Iran'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#fab207] font-semibold">{labels.postalLabel}</span>
                    <span dir="ltr">3813765675</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#fab207] shrink-0" />
                    <a href="tel:+988633809" dir="ltr" className="hover:text-[#fab207]">
                      086 - 33809 (20 Lines)
                    </a>
                  </div>
                </div>
              )}

              {pageType === 'contact-tehran' && (
                <div className="space-y-4 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#fab207] shrink-0 mt-1" />
                    <span>{texts.headOffice}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#fab207] font-semibold">{labels.postalLabel}</span>
                    <span dir="ltr">1577836331</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#fab207] shrink-0" />
                    <a href="tel:+982158754" dir="ltr" className="hover:text-[#fab207]">
                      021 - 58754
                    </a>
                  </div>
                </div>
              )}

              {pageType === 'contact-factory' && (
                <div className="space-y-4 text-sm text-gray-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#fab207] shrink-0 mt-1" />
                    <span>{texts.factoryAddress}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[#fab207] font-semibold">{labels.postalLabel}</span>
                    <span dir="ltr">3833151743</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#fab207] shrink-0" />
                    <a href="tel:+988633573306" dir="ltr" className="hover:text-[#fab207]">
                      086 - 33573306 (10 Lines)
                    </a>
                  </div>
                </div>
              )}

              {/* Shared Official Department Emails */}
              <div className="pt-6 border-t border-white/10 space-y-2.5 text-xs text-gray-400">
                <h3 className="text-sm font-bold text-white mb-3">{labels.officialEmails}</h3>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#fab207] shrink-0" />
                  <a href="mailto:Central_OFFICE@exirpouyan.com" className="hover:text-[#fab207]">
                    Central_OFFICE@exirpouyan.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#fab207] shrink-0" />
                  <a href="mailto:D.COMMERCE@exirpouyan.com" className="hover:text-[#fab207]">
                    D.COMMERCE@exirpouyan.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#fab207] shrink-0" />
                  <a href="mailto:F.COMMERCE@exirpouyan.com" className="hover:text-[#fab207]">
                    F.COMMERCE@exirpouyan.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#fab207] shrink-0" />
                  <a href="mailto:info@exirpouyan.com" className="hover:text-[#fab207]">
                    info@exirpouyan.com
                  </a>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="/pdf/catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white/5 hover:bg-[#fab207] text-white hover:text-[#18191b] text-xs font-bold border border-white/10 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>{texts.downloadCatalog}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <OnlineOrderForm lang={lang} />
            </div>
          </div>
        )}

        {/* Online Ordering */}
        {pageType === 'online-ordering' && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {texts.orderOnline}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400">{labels.orderSubtitle}</p>
            </div>
            <OnlineOrderForm lang={lang} />
          </div>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
}

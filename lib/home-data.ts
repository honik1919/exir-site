import type { Language } from './content.ts';

export interface HomeTranslations {
  dir: 'rtl' | 'ltr';
  metaTitle: string;
  metaDescription: string;
  homeLabel: string;
  productsLabel: string;
  statCapacityLabel: string;
  statYearsLabel: string;
  statKnowledgeLabel: string;
  statLabLabel: string;
  portfolioEyebrow: string;
  portfolioSubtitle: string;
  productsCountSuffix: string;
  categories: {
    slug: string;
    title: string;
    desc: string;
    image: string;
    count: string;
  }[];
  aboutHeadline: string;
  aboutSecondParagraph: string;
  aboutBadgeYear: string;
  aboutBadgeSubtitle: string;
  applicationsEyebrow: string;
  applicationsSubtitle: string;
  applications: {
    id: number;
    title: string;
    desc: string;
  }[];
  honorsEyebrow: string;
  viewAllStatues: string;
  statues: {
    img: string;
    title: string;
  }[];
  exhibitionsEyebrow: string;
  exhibitions: {
    img: string;
    title: string;
    date: string;
  }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export const HOME_CONTENT: Record<Language, HomeTranslations> = {
  fa: {
    dir: 'rtl',
    metaTitle: 'شرکت صنایع شیمیایی اکسیر پویان | تولیدکننده حلال‌های استری و هیدروکربن',
    metaDescription:
      'شرکت اکسیر پویان تولیدکننده و صادرکننده انواع حلال‌های استری سبک و سنگین، هیدروکربن‌ها، اکتان بوستر و اتیلن گلیکول‌ها با ظرفیت سالیانه بیش از ۲۰۰,۰۰۰ تن.',
    homeLabel: 'خانه',
    productsLabel: 'محصولات',
    statCapacityLabel: 'تن تولید و تقطیر سالیانه',
    statYearsLabel: 'سال تجربه تخصصی در صنعت شیمیایی',
    statKnowledgeLabel: 'شرکت دانش‌بنیان مورد تأیید ریاست جمهوری',
    statLabLabel: 'آزمایشگاه همکار استاندارد ملی و بین‌المللی',
    portfolioEyebrow: 'سبد محصولات',
    portfolioSubtitle:
      'شرکت اکسیر پویان با استفاده از سامانه‌های تولید پیشرفته و آزمایشگاه کنترل کیفیت دقیق، انواع حلال‌ها و مشتقات هیدروکربنی را با خلوص بالا عرضه می‌نماید.',
    productsCountSuffix: 'محصول',
    categories: [
      {
        slug: 'light-ester-solvents',
        title: 'حلال های استری سبک',
        desc: 'اتیل استات، بوتیل استات، متیل استات و ایزوبوتیل استات با حلالیت بسیار بالا در صنایع رنگ، چسب، چاپ و بسته‌بندی.',
        image: '/wp-content/uploads/2026/04/4-scaled.jpg',
        count: '4',
      },
      {
        slug: 'heavy-ester-solvents',
        title: 'حلال های استری سنگین',
        desc: 'بوتیل گلیکول استات، PMA، دی استات و ۲-اتیل هگزیل استات با نقطه جوش بالا و تبخیر آرام جهت رنگ‌های کوره‌ای و کویل کوتینگ.',
        image: '/wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg',
        count: '4',
      },
      {
        slug: 'hydrocarbons',
        title: 'هیدروکربن ها',
        desc: 'تقطیر سالیانه بیش از ۲۰۰,۰۰۰ تن هیدروکربن‌های سبک و سنگین، اکتان بوستر و وایت اسپریت برای بازارهای صادراتی و صنایع سوخت.',
        image: '/wp-content/uploads/2026/04/1-1-scaled.jpg',
        count: '4',
      },
      {
        slug: 'ethylene-glycol',
        title: 'اتیلن گلیکول',
        desc: 'مونو اتیلن گلیکول (MEG) و دی اتیلن گلیکول (DEG) ویژه صنایع ضدیخ، تولید پلی‌استر، بطری‌های PET و خشک‌کن‌های گاز طبیعی.',
        image: '/wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg',
        count: '2',
      },
    ],
    aboutHeadline: 'بزرگترین مجتمع تولید انواع حلال‌های استری و هیدروکربن در منطقه',
    aboutSecondParagraph:
      'سپس با توجه به رویکرد جدید وزارت نفت مبنی بر جلوگیری از خام‌فروشی و توسعه ظرفیت‌های پالایشگاهی، شرکت اکسیر پویان همگام با این حرکت ملی، با سرمایه‌گذاری در واحدهای تقطیر اتمسفریک و تقطیر در خلأ وارد عرصه تولید و صادرات هیدروکربن‌های سبک و سنگین و نفتا گردید.',
    aboutBadgeYear: '۱۳۸۳ / 2004',
    aboutBadgeSubtitle: 'تأسیس در شهرک صنعتی شماره ۲ اراک',
    applicationsEyebrow: 'کاربردهای صنعتی',
    applicationsSubtitle:
      'تولیدات شیمیایی اکسیر پویان نقش کلیدی در چرخه‌های تولید صنایع متنوع کشور و بازارهای صادراتی ایفا می‌نماید.',
    applications: [
      {
        id: 1,
        title: 'صنایع رنگ و رزین',
        desc: 'به عنوان حلال فعال در توزیع یکنواخت رنگ، پایداری امولسیون و افزایش شفافیت و درخشندگی پوشش.',
      },
      {
        id: 2,
        title: 'صنایع غذایی و اسانس',
        desc: 'به عنوان حلال استخراج، طعم‌دهنده، ماده تثبیت‌کننده و جذب‌کننده رطوبت با درجه خلوص بالا.',
      },
      {
        id: 3,
        title: 'صنایع شوینده و بهداشتی',
        desc: 'به عنوان ماده اولیه، پاک‌کننده چربی، امولسیفایر، مرطوب‌کننده و پایدارکننده محلول‌های شستشو.',
      },
      {
        id: 4,
        title: 'صنایع داروسازی',
        desc: 'به عنوان حلال استخراج و تخلیص مواد مؤثره دارویی، داروهای سنتزی و آنتی‌بیوتیک‌ها.',
      },
      {
        id: 5,
        title: 'کاشی و سرامیک',
        desc: 'در جوهرهای چاپ دیجیتال کاشی، لعاب‌های براق و روان‌سازهای فرمولاسیون سرامیک.',
      },
      {
        id: 6,
        title: 'لاستیک و پلاستیک',
        desc: 'به عنوان حلال سنتز، نرم‌کننده، پلاستی سایزر و بهبوددهنده چقرمگی و انعطاف‌پذیری پلیمرها.',
      },
    ],
    honorsEyebrow: 'افتخارات ملی',
    viewAllStatues: 'مشاهده تمامی تندیس‌ها، تقدیرنامه‌ها و گواهینامه‌ها',
    statues: [
      { img: '/wp-content/uploads/2022/03/tandis01-m.png', title: 'واحد نمونه صنعتی و معدنی' },
      { img: '/wp-content/uploads/2022/03/tandis05-m.png', title: 'صادرکننده نمونه ملی' },
      { img: '/wp-content/uploads/2022/03/tandis08-m.png', title: 'تندیس طلایی رعایت حقوق مصرف‌کنندگان' },
      { img: '/wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg', title: 'تجلیل از صادرکننده نمونه سال ۱۴۰۲' },
      { img: '/wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg', title: 'تجلیل از صادرکننده برتر سال ۱۴۰۳' },
    ],
    exhibitionsEyebrow: 'رویدادها و نمایشگاه‌ها',
    exhibitions: [
      {
        img: '/wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg',
        title: 'حضور در بیست و هشتمین نمایشگاه بین‌المللی نفت، گاز و پتروشیمی',
        date: 'اردیبهشت ۱۴۰۳',
      },
      {
        img: '/wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg',
        title: 'سی‌امین نمایشگاه بین‌المللی چاپ، بسته‌بندی و ماشین‌آلات وابسته',
        date: 'دی ۱۴۰۲',
      },
      {
        img: '/wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg',
        title: 'بیست و سومین نمایشگاه بین‌المللی رنگ، رزین و پوشش‌های صنعتی',
        date: 'آذر ۱۴۰۲',
      },
      {
        img: '/wp-content/uploads/2026/11/بازدید-استاندار-از-اکسیر-پویان.jpg',
        title: 'بازدید استاندار محترم استان مرکزی و هیئت همراه از شرکت اکسیر پویان',
        date: 'آبان ۱۴۰۳',
      },
    ],
    ctaTitle: 'آماده همکاری در تأمین انواع حلال‌های شیمیایی و هیدروکربن',
    ctaSubtitle:
      'جهت استعلام قیمت، دریافت نمونه محصول یا ثبت سفارش عمده با کارشناسان فروش اکسیر پویان در ارتباط باشید.',
  },

  en: {
    dir: 'ltr',
    metaTitle: 'Exir Pouyan – Chemical Material Manufacturer',
    metaDescription:
      'Exir Pouyan Chemical Manufacturing Company produces and exports over 200,000 tons annually of ester solvents, hydrocarbons, octane boosters, and ethylene glycols.',
    homeLabel: 'Home',
    productsLabel: 'Products',
    statCapacityLabel: 'Tons Annual Distillation Capacity',
    statYearsLabel: 'Years Chemical Manufacturing Expertise',
    statKnowledgeLabel: 'Accredited Knowledge-Based Company',
    statLabLabel: 'Certified Reference Quality Lab',
    portfolioEyebrow: 'Product Portfolio',
    portfolioSubtitle:
      'Manufactured with state-of-the-art distillation towers and rigorous laboratory quality assurance for domestic and export markets.',
    productsCountSuffix: 'Products',
    categories: [
      {
        slug: 'light-ester-solvents',
        title: 'Light Ester Solvents',
        desc: 'Ethyl Acetate, Butyl Acetate, Methyl Acetate & Isobutyl Acetate for paint, resin, adhesives, and flexible packaging.',
        image: '/wp-content/uploads/2026/04/4-scaled.jpg',
        count: '4',
      },
      {
        slug: 'heavy-ester-solvents',
        title: 'Heavy Ester Solvents',
        desc: 'Butyl Glycol Acetate, PMA, Diacetate & 2-Ethylhexyl Acetate for baking finishes and high-grade industrial enamels.',
        image: '/wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg',
        count: '4',
      },
      {
        slug: 'hydrocarbons',
        title: 'Hydrocarbons',
        desc: 'Over 200,000 tons annual distillation of heavy and light hydrocarbons, octane boosters, and mineral turpentine.',
        image: '/wp-content/uploads/2026/04/1-1-scaled.jpg',
        count: '4',
      },
      {
        slug: 'ethylene-glycol',
        title: 'Ethylene Glycols',
        desc: 'Monoethylene Glycol (MEG) and Diethylene Glycol (DEG) for coolant fluids, polyester fibers, and PET resins.',
        image: '/wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg',
        count: '2',
      },
    ],
    aboutHeadline: 'Premier Chemical Manufacturer of Solvents and Distillates',
    aboutSecondParagraph:
      'Aligned with national strategies to enhance added value and expand domestic refining capacity, Exir Pouyan entered heavy and light hydrocarbon production and export using well-equipped laboratories and specialized engineers.',
    aboutBadgeYear: '2004 / 1383',
    aboutBadgeSubtitle: 'Established in Arak Industrial Zone No. 2',
    applicationsEyebrow: 'Industrial Sectors',
    applicationsSubtitle:
      'Our high-purity chemical solvents serve as indispensable feedstocks across diverse high-precision industries.',
    applications: [
      { id: 1, title: 'Paint & Resin Industry', desc: 'Used as active solvents for uniform resin dispersion, film formation, and gloss leveling.' },
      { id: 2, title: 'Food & Flavors', desc: 'High-purity extraction solvent, flavoring carrier, stabilizing agent, and moisture retainer.' },
      { id: 3, title: 'Detergents & Cleaners', desc: 'Key component in industrial degreasers, emulsifiers, surfactants, and foaming agents.' },
      { id: 4, title: 'Pharmaceutical Industry', desc: 'Purification and extraction solvent for active pharmaceutical ingredients (APIs).' },
      { id: 5, title: 'Ceramic & Tiles', desc: 'Used in digital printing ceramic inks, glazes, and formulation lubricants.' },
      { id: 6, title: 'Rubber & Plastics', desc: 'Monomer vehicle, resin plasticizer, and elasticity enhancer in specialized polymers.' },
    ],
    honorsEyebrow: 'National Awards',
    viewAllStatues: 'View All Statues & Certifications',
    statues: [
      { img: '/wp-content/uploads/2022/03/tandis01-m.png', title: 'Exemplary Industrial Unit' },
      { img: '/wp-content/uploads/2022/03/tandis05-m.png', title: 'Top National Exporter' },
      { img: '/wp-content/uploads/2022/03/tandis08-m.png', title: 'Consumer Rights Golden Award' },
      { img: '/wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg', title: 'Honoring Top Exporter 2023-2024' },
      { img: '/wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg', title: 'Exemplary Exporter of the Year' },
    ],
    exhibitionsEyebrow: 'Events & Exhibitions',
    exhibitions: [
      { img: '/wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg', title: '28th International Oil, Gas, Refining & Petrochemical Exhibition', date: 'May 2024' },
      { img: '/wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg', title: '30th International Printing & Packaging Exhibition', date: 'Dec 2023' },
      { img: '/wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg', title: '23rd Paint, Resin, Coatings and Composites Exhibition', date: 'Nov 2023' },
      { img: '/wp-content/uploads/2026/11/بازدید-استاندار-از-اکسیر-پویان.jpg', title: 'Official Visit of Central Province Governor to Exir Pouyan Complex', date: 'Nov 2024' },
    ],
    ctaTitle: 'Ready to Supply Your Chemical Solvents and Hydrocarbons',
    ctaSubtitle:
      'Contact our commercial department for technical datasheets, quotations, and custom bulk supply agreements.',
  },

  tr: {
    dir: 'ltr',
    metaTitle: 'Exir Pouyan – Kimyasal Madde Üreticisi',
    metaDescription:
      'Exir Pouyan Kimya İmalat Şirketi; yılda 200.000 tondan fazla ester çözücü, hidrokarbon, oktan artırıcı ve etilen glikol üretir ve ihraç eder.',
    homeLabel: 'Anasayfa',
    productsLabel: 'Ürünler',
    statCapacityLabel: 'Ton Yıllık Damıtma Kapasitesi',
    statYearsLabel: 'Yıllık Kimyasal Üretim Deneyimi',
    statKnowledgeLabel: 'Onaylı Bilgi Tabanlı Şirket',
    statLabLabel: 'Ulusal ve Uluslararası Standart Laboratuvarı',
    portfolioEyebrow: 'Ürün Portföyü',
    portfolioSubtitle:
      'Gelişmiş üretim sistemleri ve titiz kalite kontrol laboratuvarı ile yüksek saflıkta çözücüler ve hidrokarbon türevleri sunuyoruz.',
    productsCountSuffix: 'Ürün',
    categories: [
      {
        slug: 'light-ester-solvents',
        title: 'Hafif Ester Çözücüler',
        desc: 'Boya, reçine, yapıştırıcı ve esnek ambalaj sanayisinde yüksek çözücü güce sahip etil, bütil, metil ve izobütil asetat.',
        image: '/wp-content/uploads/2026/04/4-scaled.jpg',
        count: '4',
      },
      {
        slug: 'heavy-ester-solvents',
        title: 'Ağır Ester Çözücüler',
        desc: 'Fırın boyaları ve rulo kaplamalar için BGA, PMA, Diasetat ve 2-Etilhekzil asetat.',
        image: '/wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg',
        count: '4',
      },
      {
        slug: 'hydrocarbons',
        title: 'Hidrokarbonlar',
        desc: 'İhracat pazarları için yılda 200.000 tondan fazla hafif ve ağır hidrokarbon, oktan artırıcı ve white spirit.',
        image: '/wp-content/uploads/2026/04/1-1-scaled.jpg',
        count: '4',
      },
      {
        slug: 'ethylene-glycol',
        title: 'Etilen Glikol',
        desc: 'Antifriz, soğutucu sıvılar, polyester elyaf ve PET reçineleri için MEG ve DEG üretimi.',
        image: '/wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg',
        count: '2',
      },
    ],
    aboutHeadline: 'Bölgenin Önde Gelen Ester Çözücü ve Hidrokarbon Tesisi',
    aboutSecondParagraph:
      'Ham madde satışından kaçınma ve rafineri kapasitelerini geliştirme yaklaşımıyla uyumlu olarak Exir Pouyan, donanımlı laboratuvarları ve uzman kadrosuyla hafif ve ağır hidrokarbon ihracatında güçlü bir konuma ulaşmıştır.',
    aboutBadgeYear: '2004 / 1383',
    aboutBadgeSubtitle: 'Arak 2. Sanayi Bölgesinde Kuruldu',
    applicationsEyebrow: 'Uygulama Alanları',
    applicationsSubtitle:
      'Yüksek saflıktaki kimyasal ürünlerimiz, çeşitli yüksek hassasiyetli endüstrilerde temel hammadde olarak kullanılmaktadır.',
    applications: [
      { id: 1, title: 'Boya ve Reçine Sanayisi', desc: 'Homojen boya dağılımı ve parlaklık kontrolü sağlayan aktif çözücüler.' },
      { id: 2, title: 'Gıda ve Aroma Sanayisi', desc: 'Yüksek saflıkta ekstraksiyon çözücüsü ve aroma taşıyıcı.' },
      { id: 3, title: 'Deterjan ve Temizlik', desc: 'Endüstriyel yağ çözücü ve emülgatör formülasyonları.' },
      { id: 4, title: 'İlaç Sanayisi', desc: 'Etkin ilaç hammaddelerinin saflaştırılması ve ekstraksiyonu.' },
      { id: 5, title: 'Seramik ve Karo', desc: 'Dijital seramik mürekkepleri ve sır formülasyonları.' },
      { id: 6, title: 'Kauçuk ve Plastik', desc: 'Polimer esnekliğini artıran plastikleştirici ve taşıyıcı solventler.' },
    ],
    honorsEyebrow: 'Ulusal Ödüller',
    viewAllStatues: 'Tüm Ödülleri ve Sertifikaları Görün',
    statues: [
      { img: '/wp-content/uploads/2022/03/tandis01-m.png', title: 'Örnek Sanayi Kuruluşu' },
      { img: '/wp-content/uploads/2022/03/tandis05-m.png', title: 'Ulusal İhracat Şampiyonu' },
      { img: '/wp-content/uploads/2022/03/tandis08-m.png', title: 'Tüketici Hakları Altın Ödülü' },
      { img: '/wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg', title: '2023-2024 En İyi İhracatçı Ödülü' },
      { img: '/wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg', title: 'Yılın Örnek İhracatçısı Plaketi' },
    ],
    exhibitionsEyebrow: 'Etkinlikler ve Fuarlar',
    exhibitions: [
      { img: '/wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg', title: '28. Uluslararası Petrol, Gaz ve Petrokimya Fuarı', date: 'Mayıs 2024' },
      { img: '/wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg', title: '30. Uluslararası Baskı ve Ambalaj Fuarı', date: 'Aralık 2023' },
      { img: '/wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg', title: '23. Boya, Reçine ve Endüstriyel Kaplamalar Fuarı', date: 'Kasım 2023' },
      { img: '/wp-content/uploads/2026/11/بازدید-استاندار-از-اکسیر-پویان.jpg', title: 'Merkezi Eyalet Valisinin Exir Pouyan Ziyareti', date: 'Kasım 2024' },
    ],
    ctaTitle: 'Kimyasal Çözücü ve Hidrokarbon Tedariki İçin Hazırız',
    ctaSubtitle:
      'Fiyat teklifi, teknik veri sayfaları ve toplu tedarik anlaşmaları için ticari ekibimizle iletişime geçin.',
  },

  ru: {
    dir: 'ltr',
    metaTitle: 'Exir Pouyan – Производитель химических материалов',
    metaDescription:
      'Химическая компания Exir Pouyan производит и экспортирует более 200 000 тонн эфирных растворителей, углеводородов, октан-корректоров и этиленгликолей в год.',
    homeLabel: 'Главная',
    productsLabel: 'Продукция',
    statCapacityLabel: 'Тонн годовой дистилляции и производства',
    statYearsLabel: 'Лет профессионального опыта в химпроме',
    statKnowledgeLabel: 'Аккредитованная наукоемкая компания',
    statLabLabel: 'Сертифицированная испытательная лаборатория',
    portfolioEyebrow: 'Ассортимент продукции',
    portfolioSubtitle:
      'Современные ректификационные колонны и строгий лабораторный контроль гарантируют высочайшую чистоту наших растворителей и углеводородов.',
    productsCountSuffix: 'Продуктов',
    categories: [
      {
        slug: 'light-ester-solvents',
        title: 'Легкие эфирные растворители',
        desc: 'Этилацетат, бутилацетат, метилацетат и изобутилацетат для лакокрасочной, клеевой и упаковочной промышленности.',
        image: '/wp-content/uploads/2026/04/4-scaled.jpg',
        count: '4',
      },
      {
        slug: 'heavy-ester-solvents',
        title: 'Тяжелые эфирные растворители',
        desc: 'Бутилгликольацетат, ПМА, диацетат и 2-этилгексилацетат для эмалей горячей сушки и рулонных покрытий.',
        image: '/wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg',
        count: '4',
      },
      {
        slug: 'hydrocarbons',
        title: 'Углеводороды',
        desc: 'Более 200 000 тонн дистилляции тяжелых и легких углеводородов, октан-корректоров и уайт-спирита.',
        image: '/wp-content/uploads/2026/04/1-1-scaled.jpg',
        count: '4',
      },
      {
        slug: 'ethylene-glycol',
        title: 'Этиленгликоли',
        desc: 'Моноэтиленгликоль (МЭГ) и диэтиленгликоль (ДЭГ) для антифризов, полиэфирных волокон и ПЭТ.',
        image: '/wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg',
        count: '2',
      },
    ],
    aboutHeadline: 'Ведущий комплекс по производству эфирных растворителей и углеводородов',
    aboutSecondParagraph:
      'Следуя стратегии глубокой переработки углеводородного сырья, компания Exir Pouyan вышла на лидирующие позиции в производстве и экспорте легких и тяжелых углеводородов и нафты.',
    aboutBadgeYear: '2004 / 1383',
    aboutBadgeSubtitle: 'Основана в промзоне №2 г. Арак',
    applicationsEyebrow: 'Сферы применения',
    applicationsSubtitle:
      'Наши химические реагенты высокой чистоты служат незаменимым сырьем в ключевых отраслях промышленности.',
    applications: [
      { id: 1, title: 'Лакокрасочная промышленность', desc: 'Активные растворители для равномерного распределения смол и блеска.' },
      { id: 2, title: 'Пищевая промышленность', desc: 'Экстракционные растворители высокой степени очистки и стабилизаторы.' },
      { id: 3, title: 'Моющие средства', desc: 'Компоненты промышленных обезжиривателей и эмульгаторов.' },
      { id: 4, title: 'Фармацевтика', desc: 'Растворители для экстракции и очистки активных фармсубстанций.' },
      { id: 5, title: 'Керамика и плитка', desc: 'Керамические чернила для цифровой печати и глазури.' },
      { id: 6, title: 'Резина и пластмассы', desc: 'Пластификаторы и модификаторы полимерных матриц.' },
    ],
    honorsEyebrow: 'Национальные награды',
    viewAllStatues: 'Посмотреть все награды и сертификаты',
    statues: [
      { img: '/wp-content/uploads/2022/03/tandis01-m.png', title: 'Образцовое промышленное предприятие' },
      { img: '/wp-content/uploads/2022/03/tandis05-m.png', title: 'Лучший национальный экспортер' },
      { img: '/wp-content/uploads/2022/03/tandis08-m.png', title: 'Золотая награда прав потребителей' },
      { img: '/wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg', title: 'Лучший экспортер 2023-2024' },
      { img: '/wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg', title: 'Почетный диплом экспортера года' },
    ],
    exhibitionsEyebrow: 'События и выставки',
    exhibitions: [
      { img: '/wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg', title: '28-я Международная выставка нефти, газа и нефтехимии', date: 'Май 2024' },
      { img: '/wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg', title: '30-я Международная выставка печати и упаковки', date: 'Декабрь 2023' },
      { img: '/wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg', title: '23-я Выставка лаков, красок и смол', date: 'Ноябрь 2023' },
      { img: '/wp-content/uploads/2026/11/بازدید-استاندار-از-اکسیر-پویان.jpg', title: 'Визит губернатора провинции Меркези на завод Exir Pouyan', date: 'Ноябрь 2024' },
    ],
    ctaTitle: 'Готовы обеспечить поставки растворителей и углеводородов',
    ctaSubtitle:
      'Свяжитесь с нашим коммерческим отделом для получения паспортов безопасности (MSDS) и коммерческих предложений.',
  },

  ar: {
    dir: 'rtl',
    metaTitle: 'إكسير بويان – مصنع المواد الكيميائية',
    metaDescription:
      'تُنتج شركة إكسير بويان وتصدّر سنوياً أكثر من 200,000 طن من المذيبات الإسترية الخفيفة والثقيلة والهيدروكربونات ومعززات الأوكتان وإيثيلين غليكول.',
    homeLabel: 'الرئيسية',
    productsLabel: 'المنتجات',
    statCapacityLabel: 'طن طاقة الإنتاج والتقطير السنوية',
    statYearsLabel: 'عاماً من الخبرة في الصناعات الكيميائية',
    statKnowledgeLabel: 'شركة قائمة على المعرفة معتمدة رسمياً',
    statLabLabel: 'مختبر مرجعي مطابق للمعايير الدولية',
    portfolioEyebrow: 'مجموعة المنتجات',
    portfolioSubtitle:
      'تُنتج شركة إكسير بويان عبر أحدث أبراج التقطير ومختبرات مراقبة الجودة مجموعة متكاملة من المذيبات والمشتقات الهيدروكربونية عالية النقاء.',
    productsCountSuffix: 'منتجات',
    categories: [
      {
        slug: 'light-ester-solvents',
        title: 'مذيبات إسترية خفيفة',
        desc: 'إيثيل أسيتات وبوتيل أسيتات وميثيل أسيتات وإيزوبوتيل أسيتات لصناعات الطلاء والراتنج والتغليف واللواصق.',
        image: '/wp-content/uploads/2026/04/4-scaled.jpg',
        count: '4',
      },
      {
        slug: 'heavy-ester-solvents',
        title: 'مذيبات إسترية ثقيلة',
        desc: 'بوتيل غليكول أسيتات و PMA ودي أسيتات و 2-إيثيل هكسيل أسيتات لدهانات الأفران والطلاءات الصناعية.',
        image: '/wp-content/uploads/2026/08/حلال-های-استری-سنگین.jpg',
        count: '4',
      },
      {
        slug: 'hydrocarbons',
        title: 'الهيدروكربونات',
        desc: 'تقطير أكثر من 200,000 طن سنوياً من الهيدروكربونات الخفيفة والثقيلة ومعزز الأوكتان ووايت سبيريت.',
        image: '/wp-content/uploads/2026/04/1-1-scaled.jpg',
        count: '4',
      },
      {
        slug: 'ethylene-glycol',
        title: 'إيثيلين غليكول',
        desc: 'مونو إيثيلين غليكول (MEG) ودي إيثيلين غليكول (DEG) لصناعات مضادات التجمد وألياف البوليستر و PET.',
        image: '/wp-content/uploads/2026/11/نهایی-سایت-4-1024x683.jpg',
        count: '2',
      },
    ],
    aboutHeadline: 'أكبر مجمع لإنتاج المذيبات الإسترية وتقطير الهيدروكربونات في المنطقة',
    aboutSecondParagraph:
      'وفقاً للنهج الوطني القائم على تجنب بيع المواد الخام وتطوير طاقات المصافي، دخلت شركة إكسير بويان بقوة مجال إنتاج وتصدير الهيدروكربونات الخفيفة والثقيلة والنافتا بفضل مختبرها المجهز وكوادرها المتخصصة.',
    aboutBadgeYear: '2004 / 1383',
    aboutBadgeSubtitle: 'تأسست في المدينة الصناعية رقم 2 بأراك',
    applicationsEyebrow: 'القطاعات الصناعية',
    applicationsSubtitle:
      'تؤدي منتجاتنا الكيميائية عالية النقاء دوراً محورياً في سلاسل الإنتاج بمختلف الصناعات المحلية وأسواق التصدير.',
    applications: [
      { id: 1, title: 'صناعات الطلاء والراتنج', desc: 'يُستخدم كمذيب فعال لتوزيع الطلاء بشكل متجانس واستقرار المستحلب وتحسين اللمعان.' },
      { id: 2, title: 'الصناعات الغذائية', desc: 'يُستخدم كمذيب استخلاص ومنكِّه ومثبِّت وماص للرطوبة بدرجة نقاء عالية.' },
      { id: 3, title: 'صناعة المنظفات', desc: 'يُستخدم كمادة خام ومزيل للشحوم ومستحلب ومثبت لمحاليل الغسيل الصناعية.' },
      { id: 4, title: 'الصناعة الدوائية', desc: 'يُستخدم كمذيب لاستخلاص وتنقية المواد الفعالة والمستحضرات الصيدلانية.' },
      { id: 5, title: 'صناعة البلاط والسيراميك', desc: 'يدخل في أحبار الطباعة الرقمية للسيراميك والطلاء الزجاجي اللامع.' },
      { id: 6, title: 'صناعة المطاط والبلاستيك', desc: 'يُستخدم كمذيب وملدِّن لتحسين مرونة وصلابة البوليمرات واللدائن.' },
    ],
    honorsEyebrow: 'التكريمات الوطنية',
    viewAllStatues: 'عرض جميع التماثيل والشهادات التقديرية',
    statues: [
      { img: '/wp-content/uploads/2022/03/tandis01-m.png', title: 'الوحدة الصناعية والمعدنية النموذجية' },
      { img: '/wp-content/uploads/2022/03/tandis05-m.png', title: 'المصدّر الوطني النموذجي' },
      { img: '/wp-content/uploads/2022/03/tandis08-m.png', title: 'التمثال الذهبي لحماية حقوق المستهلك' },
      { img: '/wp-content/uploads/2025/09/صادرکننده-1402-scaled-460x460.jpg', title: 'تكريم المصدّر النموذجي لعام 1402' },
      { img: '/wp-content/uploads/2024/02/تجلیل-از-صادرکنندگان-نمونه-سال-1403-460x460.jpg', title: 'درع المصدّر المتميز لعام 1403' },
    ],
    exhibitionsEyebrow: 'الفعاليات والمعارض',
    exhibitions: [
      { img: '/wp-content/uploads/2024/02/نمایشگاه-نفت-1404-scaled-550x400.jpg', title: 'المعرض الدولي الثامن والعشرون للنفط والغاز والبتروكيماويات', date: 'مايو 2024' },
      { img: '/wp-content/uploads/2024/02/نمایشگاه-چاپ-و-بسته-بندی-1403-scaled-550x400.jpg', title: 'المعرض الدولي الثلاثون للطباعة والتغليف', date: 'ديسمبر 2023' },
      { img: '/wp-content/uploads/2026/09/نمایشگاه-رنگ-و-رزین-1403-scaled-550x400.jpg', title: 'المعرض الدولي الثالث والعشرون للدهانات والراتنجات', date: 'نوفمبر 2023' },
      { img: '/wp-content/uploads/2026/11/بازدید-استاندار-از-اکسیر-پویان.jpg', title: 'زيارة محافظ المحافظة المركزية والوفد المرافق لشركة إكسير بويان', date: 'نوفمبر 2024' },
    ],
    ctaTitle: 'مستعدون لتوريد المذيبات الكيميائية والهيدروكربونات',
    ctaSubtitle:
      'تواصلوا مع فريق المبيعات لدينا للحصول على صحائف البيانات الفنية وعروض الأسعار واتفاقيات التوريد.',
  },
};

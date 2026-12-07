import type { Language } from './content.ts';

export interface CorporateLocalizedEntry {
  title: string;
  heading: string;
  paragraphs: string[];
}

export const CORPORATE_CONTENT: Record<string, Record<Language, CorporateLocalizedEntry>> = {
  "about-us": {
    "fa": {
      "title": "درباره ما – اکسیرپویان",
      "heading": "درباره ما",
      "paragraphs": [
        "اکسیرپویان",
        "شرکت اکسیر پویان با داشتن حداقل دو دهه تجربه در زمینه تولید انواع مواد شیمیایی آلی، در سال 1383 در شهرک صنعتی شماره 2 اراک، فعالیت خود را با هدف ایجاد اشتغال و خود کفایی صنعتی و با رویکرد تأمین نیاز داخلی و ورود به بازار های منطقه و بین الملل، در زمینه تولید انواع حلال های شیمیایی آلیفاتیک، آروماتیک و گلیکولها، انواع استر های سبک و سنگین نظیر اتیل استات، بوتیل استات، متیل استات، بوتیل گلیکول استات و … در مساحتی به وسعت بیش از سه هکتار آغاز نمود.",
        "اهداف و ماموریت",
        "بر اساس رویکرد جدید وزارت نفت، مبتنی بر پرهيز از خام فروشی و توسعه ظرفيتهای پالايشگاهی كشور، شركت اكسير پويان، خود را همگام با اين حركت ملی نمود و بصورت كاملاً جدي وارد عرصه توليد كنندگان و صادرکنندگان هیدروکربن های سبک و هیدروکربن های سنگین و نفتا گردید. این واحد صنعتی مفتخر است با بهره گیری از آزمایشگاه مجهز و استاندارد و بکارگیری نیروهای مجرب و متخصص، در جهت تحقق اهداف عالی خود، رضایتمندی مشتریان را حاصل نماید.",
        "دریافت کاتالوگ شرکت",
        "محصولات اصلی اکسیر پویان",
        "اتیلن گلایکول ها",
        "اتیلن گلیکول ها به عنوان یک ماده ای شیمیایی که معمولا  به عنوان ضدیخ و مایع خنک کننده استفاده میشود یکی از محصولات اصلی شرکت اکسیرپویان می باشد.",
        "اتیلن گلیکول ها",
        "شرکت اکسیر پویان",
        "در این گروه 14 محصول تولید و به بازار عرضه می نماید.",
        "هیدروکربن ها",
        "هیدروکربن‌های سبک و سنگین صرفاً یک نام تجاری بوده که می‌تواند حاصل از بلندینگ، برش ­گیری و یا شیرین سازی باشد. بلندینگ عموماً از ترکیب مواد مشخص تا رسیدن به مشخصات مطلوب می‌باشد.",
        "هیدروکربن ها",
        "شرکت اکسیر پویان",
        "در این گروه 8 محصول تولید و به بازار عرضه می نماید.",
        "حلال های استری سنگین",
        "شرکت اکسیر پویان مفتخر به تولید و صادرات سالیانه بیش از 200،000 تن هیدروکربن های سبک و سنگین و بالابرنده اکتان سوخت به کشورهای همسایه و منطقه می باشد.",
        "حلال های استری سنگین",
        "شرکت اکسیر پویان",
        "در این گروه 14 محصول تولید و به بازار عرضه می نماید.",
        "حلال های استری سبک",
        "معمولا به عنوان حلال در صنایع مختلف استفاده می‌شوند.",
        "حلال‌های استری",
        "در گروه حلال‌های قطبی قرار می‌گیرند که مواد تشکیل‌دهنده‌ی آنها با جاذبه‌ی الکترواستاتیکی به یکدیگر جذب می‌شود.",
        "حلال های استری سبک",
        "شرکت اکسیر پویان",
        "در این گروه 14 محصول تولید و به بازار عرضه می نماید."
      ]
    },
    "en": {
      "title": "About Us – Exir Pouyan",
      "heading": "About Us",
      "paragraphs": [
        "Exir Pouyan",
        "With at least two decades of experience in producing organic chemicals, Exir Pouyan Company began operations in 2004 in Industrial Zone No. 2 of Arak, aiming to create employment and industrial self-sufficiency and to supply domestic needs and enter regional and international markets. It produces aliphatic and aromatic chemical solvents, glycols and light and heavy esters such as ethyl acetate, butyl acetate, methyl acetate, butyl glycol acetate and others on an area of more than three hectares.",
        "Goals and Mission",
        "Based on the Ministry of Petroleum’s new approach to avoiding raw sales and expanding the country’s refining capacity, Exir Pouyan aligned itself with this national movement and entered the field of light and heavy hydrocarbon and naphtha production and export in earnest. This industrial unit is proud to achieve its high goals and customer satisfaction by using a well-equipped, standard laboratory and experienced, specialized personnel.",
        "Download Company Catalog",
        "Main products of Exir Pouyan",
        "Ethylene Glycols",
        "Ethylene glycols, a chemical commonly used as antifreeze and coolant, are among the main products of Exir Pouyan Company.",
        "Ethylene glycols",
        "Exir Pouyan Company",
        "produces and supplies 14 products in this group.",
        "Hydrocarbons",
        "Light and heavy hydrocarbons are merely trade names that may result from blending, cutting or sweetening. Blending generally involves combining specific materials to reach the desired specifications.",
        "Hydrocarbons",
        "Exir Pouyan Company",
        "produces and supplies 8 products in this group.",
        "Heavy ester solvents",
        "Exir Pouyan Company is proud to annually produce and export more than 200,000 tons of light and heavy hydrocarbons and fuel octane boosters to neighboring and regional countries.",
        "Heavy ester solvents",
        "Exir Pouyan Company",
        "produces and supplies 14 products in this group.",
        "Light ester solvents",
        "They are commonly used as solvents in various industries.",
        "Ester solvents",
        "belong to the group of polar solvents, whose constituents are attracted to each other by electrostatic forces.",
        "Light ester solvents",
        "Exir Pouyan Company",
        "produces and supplies 14 products in this group."
      ]
    },
    "tr": {
      "title": "Hakkımızda – Exir Pouyan",
      "heading": "Hakkımızda",
      "paragraphs": [
        "Exir Pouyan",
        "Organik kimyasalların üretiminde en az yirmi yıllık deneyime sahip olan Exir Pouyan Şirketi, 2004 yılında Arak 2. Sanayi Bölgesi’nde istihdam yaratmak, sanayide kendine yeterliliği sağlamak, iç talebi karşılamak ve bölgesel ve uluslararası pazarlara girmek amacıyla; alifatik ve aromatik kimyasal çözücüler, glikoller ile etil asetat, bütil asetat, metil asetat, bütil glikol asetat gibi hafif ve ağır esterleri üç hektardan fazla bir alanda üretmeye başlamıştır.",
        "Hedefler ve Misyon",
        "Petrol Bakanlığı’nın ham madde satışından kaçınma ve ülkenin rafineri kapasitesini geliştirme yönündeki yeni yaklaşımı doğrultusunda Exir Pouyan Şirketi bu ulusal harekete katılarak hafif ve ağır hidrokarbon ile nafta üretim ve ihracatı alanına tam anlamıyla girmiştir. Bu sanayi kuruluşu, donanımlı ve standart bir laboratuvar ile deneyimli ve uzman personel kullanarak yüksek hedeflerine ve müşteri memnuniyetine ulaşmaktan gurur duymaktadır.",
        "Şirket Kataloğunu İndirin",
        "Exir Pouyan'ın ana ürünleri",
        "Etilen Glikoller",
        "Genellikle antifriz ve soğutucu sıvı olarak kullanılan bir kimyasal olan etilen glikoller, Exir Pouyan Şirketi’nin ana ürünlerinden biridir.",
        "Etilen Glikoller",
        "Exir Pouyan Şirketi",
        "bu grupta 14 ürün üretmekte ve pazara sunmaktadır.",
        "Hidrokarbonlar",
        "Hafif ve ağır hidrokarbonlar yalnızca bir ticari addır; harmanlama, kesim veya tatlandırma yoluyla elde edilebilir. Harmanlama genellikle istenen spesifikasyonlara ulaşmak için belirli malzemelerin birleştirilmesidir.",
        "Hidrokarbonlar",
        "Exir Pouyan Şirketi",
        "bu grupta 8 ürün üretmekte ve pazara sunmaktadır.",
        "Ağır ester çözücüler",
        "Exir Pouyan Şirketi, komşu ve bölge ülkelerine yılda 200.000 tonun üzerinde hafif ve ağır hidrokarbon ile yakıt oktan artırıcı üretip ihraç etmekten gurur duymaktadır.",
        "Ağır ester çözücüler",
        "Exir Pouyan Şirketi",
        "bu grupta 14 ürün üretmekte ve pazara sunmaktadır.",
        "Hafif ester çözücüler",
        "Genellikle çeşitli endüstrilerde çözücü olarak kullanılırlar.",
        "Ester çözücüler",
        "elektrostatik çekimle birbirine bağlanan bileşenlerden oluşan polar çözücüler grubunda yer alır.",
        "Hafif ester çözücüler",
        "Exir Pouyan Şirketi",
        "bu grupta 14 ürün üretmekte ve pazara sunmaktadır."
      ]
    },
    "ru": {
      "title": "О нас – Exir Pouyan",
      "heading": "О нас",
      "paragraphs": [
        "Exir Pouyan",
        "Обладая как минимум двадцатилетним опытом производства органических химикатов, компания Exir Pouyan в 2004 году начала деятельность в промышленной зоне № 2 города Арак с целью создания рабочих мест, промышленного самообеспечения, удовлетворения внутреннего спроса и выхода на региональные и международные рынки: производство алифатических и ароматических химических растворителей, гликолей и лёгких и тяжёлых сложных эфиров, таких как этилацетат, бутилацетат, метилацетат, бутилгликольацетат и других, на площади более трёх гектаров.",
        "Цели и миссия",
        "В соответствии с новым подходом Министерства нефти, направленным на отказ от продажи сырья и развитие нефтеперерабатывающих мощностей страны, компания Exir Pouyan присоединилась к этому общенациональному движению и всерьёз вошла в сферу производства и экспорта лёгких и тяжёлых углеводородов и нафты. Это промышленное предприятие гордится достижением своих высоких целей и удовлетворённостью клиентов благодаря оснащённой стандартной лаборатории и опытному, квалифицированному персоналу.",
        "Скачать каталог компании",
        "Основная продукция Exir Pouyan",
        "Этиленгликоли",
        "Этиленгликоли — химическое вещество, обычно используемое в качестве антифриза и охлаждающей жидкости, — являются одним из основных продуктов компании Exir Pouyan.",
        "Этиленгликоли",
        "Компания Exir Pouyan",
        "производит и поставляет 14 продуктов этой группы.",
        "Углеводороды",
        "Лёгкие и тяжёлые углеводороды — это лишь торговое название; они могут быть получены смешением, фракционированием или очисткой. Смешение обычно представляет собой соединение определённых материалов для достижения требуемых характеристик.",
        "Углеводороды",
        "Компания Exir Pouyan",
        "производит и поставляет 8 продуктов этой группы.",
        "Тяжёлые сложноэфирные растворители",
        "Компания Exir Pouyan гордится тем, что ежегодно производит и экспортирует более 200 000 тонн лёгких и тяжёлых углеводородов и октановых присадок к топливу в соседние страны и страны региона.",
        "Тяжёлые сложноэфирные растворители",
        "Компания Exir Pouyan",
        "производит и поставляет 14 продуктов этой группы.",
        "Лёгкие сложноэфирные растворители",
        "Обычно используются в качестве растворителей в различных отраслях промышленности.",
        "Сложноэфирные растворители",
        "относятся к группе полярных растворителей, компоненты которых притягиваются друг к другу электростатическими силами.",
        "Лёгкие сложноэфирные растворители",
        "Компания Exir Pouyan",
        "производит и поставляет 14 продуктов этой группы."
      ]
    },
    "ar": {
      "title": "من نحن – إكسير بويان",
      "heading": "من نحن",
      "paragraphs": [
        "إكسير بويان",
        "بخبرة لا تقل عن عقدين في إنتاج المواد الكيميائية العضوية، بدأت شركة إكسير بويان نشاطها عام 2004 في المدينة الصناعية رقم 2 بمدينة أراك، بهدف توفير فرص العمل وتحقيق الاكتفاء الصناعي وتلبية الاحتياجات المحلية ودخول الأسواق الإقليمية والدولية، في إنتاج المذيبات الكيميائية الأليفاتية والعطرية والجليكولات والإسترات الخفيفة والثقيلة مثل إيثيل أسيتات وبوتيل أسيتات وميثيل أسيتات وبوتيل جليكول أسيتات وغيرها، على مساحة تزيد على ثلاثة هكتارات.",
        "الأهداف والمهمة",
        "وفقًا للنهج الجديد لوزارة النفط القائم على تجنب بيع المواد الخام وتطوير طاقات المصافي في البلاد، سارت شركة إكسير بويان مع هذا التحرك الوطني ودخلت بشكل جاد مجال إنتاج وتصدير الهيدروكربونات الخفيفة والثقيلة والنافتا. وتفخر هذه الوحدة الصناعية بتحقيق أهدافها العليا ورضا عملائها من خلال مختبر مجهز ومعياري وكوادر خبيرة ومتخصصة.",
        "تحميل كتالوج الشركة",
        "منتجات إكسير بويان الرئيسية",
        "إيثيلين غليكول",
        "جليكولات الإيثيلين، كمادة كيميائية تُستخدم عادةً كمضاد للتجمد وسائل تبريد، هي من المنتجات الرئيسية لشركة إكسير بويان.",
        "جليكولات الإيثيلين",
        "شركة إكسير بويان",
        "تُنتج 14 منتجًا في هذه المجموعة وتطرحها في السوق.",
        "الهيدروكربونات",
        "الهيدروكربونات الخفيفة والثقيلة هي مجرد اسم تجاري، ويمكن أن تكون ناتجة عن الخلط أو التقطير أو التحلية. والخلط عمومًا هو مزج مواد محددة للوصول إلى المواصفات المطلوبة.",
        "الهيدروكربونات",
        "شركة إكسير بويان",
        "تُنتج 8 منتجات في هذه المجموعة وتطرحها في السوق.",
        "مذيبات إسترية ثقيلة",
        "تفخر شركة إكسير بويان بإنتاج وتصدير أكثر من 200,000 طن سنويًا من الهيدروكربونات الخفيفة والثقيلة ومعززات أوكتان الوقود إلى الدول المجاورة ودول المنطقة.",
        "مذيبات إسترية ثقيلة",
        "شركة إكسير بويان",
        "تُنتج 14 منتجًا في هذه المجموعة وتطرحها في السوق.",
        "مذيبات إسترية خفيفة",
        "تُستخدم عادةً كمذيبات في مختلف الصناعات.",
        "المذيبات الإسترية",
        "تندرج ضمن مجموعة المذيبات القطبية التي تنجذب مكوناتها إلى بعضها بعضًا بواسطة الجذب الكهروستاتيكي.",
        "مذيبات إسترية خفيفة",
        "شركة إكسير بويان",
        "تُنتج 14 منتجًا في هذه المجموعة وتطرحها في السوق."
      ]
    },
    "fa-af": {
      "title": "درباره ما – اکسیرپویان",
      "heading": "درباره ما",
      "paragraphs": [
        "اکسیر پویان",
        "شرکت صنایع کیمیاوی اکسیر پویان با بیش از دو دهه تجربه در تولید مواد کیمیاوی عضوی، فعالیت خود را در سال ۱۳۸۳ در شهرک صنعتی نمبر ۲ اراک در مساحتی بیش از سه هکتار آغاز نمود تا ضمن تأمین نیازهای صنعتی، اموال کیمیاوی و حلال‌های باکیفیت را به بازارهای افغانستان و منطقه صادر نماید.",
        "اهداف و مأموریت",
        "همسو با سیاست جلوگیری از فروش مواد خام و توسعه ظرفیت‌های تصفیه‌خانه‌ای، اکسیر پویان تولید و صادرات هایدروکربن‌های سبک و سنگین، نفتا و حلال‌های استری نظیر اتیل استات، بوتیل استات، متیل استات و بوتیل گلیکول استات را با لابراتوار معیاری و تیم تخصصی خود گسترش داده است.",
        "محصولات و تولیدات اصلی اکسیر پویان",
        "اتیلن گلایکول‌ها (MEG / DEG) به عنوان ماده اساسی انتی‌فریز و مایعات خنک‌کننده صنعتی.",
        "هایدروکربن‌های سبک و سنگین با ظرفیت تصفیه سالیانه بیش از ۲۰۰,۰۰۰ تن جهت صادرات.",
        "حلال‌های استری سبک و سنگین ویژه کارخانه‌های رنگ، چسب، چاپ و بسته‌بندی در هرات، کابل و مزار شریف."
      ]
    },
    "tg": {
      "title": "Дар бораи мо – Эксир Пӯён",
      "heading": "Дар бораи мо",
      "paragraphs": [
        "Эксир Пӯён",
        "Ширкати Эксир Пӯён бо зиёда аз бист сол таҷриба дар истеҳсоли маводи кимиёвии органикӣ соли 2004 дар минтақаи саноатии №2 шаҳри Арок дар масоҳати беш аз се гектар фаъолияти худро оғоз намуда, ба истеҳсоли ҳалкунандаҳои алифатикӣ, ароматикӣ, гликолҳо ва эфирҳои сабуку вазнин шурӯъ кард.",
        "Мақсад ва рисолат",
        "Тибқи сиёсати рушди коркарди амиқи нафту кимиё, ширкати Эксир Пӯён бо такя ба озмоишгоҳи муосири стандартӣ ва мутахассисони соҳибтаҷриба ба истеҳсол ва содироти карбогидридҳои сабуку вазнин ва ҳалкунандаҳои саноатӣ ба кишварҳои минтақа машғул аст.",
        "Маҳсулоти асосии Эксир Пӯён",
        "Этиленгликолҳо — моддаи кимиёвии асосӣ барои истеҳсоли антифриз, нахҳои полиэфирӣ ва зарфҳои PET.",
        "Карбогидридҳо — истеҳсол ва содироти солонаи зиёда аз 200 000 тонна карбогидридҳои сабук, вазнин ва баландбардорандаи октан.",
        "Ҳалкунандаҳои эфирии сабук ва вазнин — этилацетат, бутилацетат, метилацетат, BGA ва PMA барои саноати ранг, ширеш ва чоп."
      ]
    },
    "uz": {
      "title": "Biz haqimizda – Exir Pouyan",
      "heading": "Biz haqimizda",
      "paragraphs": [
        "Exir Pouyan",
        "Organik kimyoviy moddalar ishlab chiqarishda yigirma yildan ortiq tajribaga ega Exir Pouyan kompaniyasi 2004-yilda Arak 2-sonli sanoat zonasida uch gektardan ortiq maydonda ish boshlagan. Kompaniya alifatik va aromatik erituvchilar, glikollar hamda etil asetat, butil asetat, metil asetat kabi yengil va ogʻir efirlarni ishlab chiqaradi.",
        "Maqsad va missiya",
        "Neft xomashyosini chuqur qayta ishlash va eksport salohiyatini oshirish strategiyasiga muvofiq, Exir Pouyan zamonaviy sinov laboratoriyasi va malakali mutaxassislari bilan yengil va ogʻir uglevodorodlar hamda nafta ishlab chiqarish va eksport qilishda yetakchi oʻrinni egallagan.",
        "Exir Pouyan asosiy mahsulotlari",
        "Etilen glikollar — antifriz, sovutish suyuqliklari va poliester tolalar ishlab chiqarishda asosiy kimyoviy xomashyo.",
        "Uglevodorodlar — yiliga 200 000 tonnadan ortiq yengil va ogʻir uglevodorodlar hamda yoqilgʻi oktan oshiruvchilari eksporti.",
        "Yengil va ogʻir efir erituvchilar — boʻyoq, smola, yelim va qadoqlash sanoati uchun yuqori tozalikdagi qutbli erituvchilar."
      ]
    }
  },
  "company-resume": {
    "fa": {
      "title": "رزومه شرکت – اکسیرپویان",
      "heading": "رزومه شرکت",
      "paragraphs": [
        "شرکت اکسیر پویان با بیش از دو دهه تجربه در صنعت مواد شیمیایی، فعالیت خود را در سال ۱۳۸۳ در شهرک صنعتی شماره ۲ اراک و با هدف ایجاد اشتغال، توسعه خودکفایی صنعتی و تأمین نیاز بازارهای داخلی و منطقه‌ای در مساحتی بیش از سه هکتار آغاز نمود.",
        "این شرکت با بهره‌گیری از دانش فنی و تجهیزات به‌روز، در زمینه تولید انواع حلال‌های شیمیایی آلیفاتیک، آروماتیک،گلیکول هاو انواع استر های سبک و سنگین نظیر اتیل استات، بوتیل استات، متیل استات، بوتیل گلیکول استات و سایر حلال های شیمیایی فعالیت می‌نماید.",
        "اکسیر پویان افتخار ثبت اختراع در تولید محصول و فرایند عملیات تولید را به کمک همکاران متخصص خود نهادینه نموده است. از این رو در چند سال گذشته پس از بررسی های انجام شده توسط معاونت علمی و فناوری ریاست جمهوری ، در زمره شرکت های دانش بنیان قرار گرفت و در سال های اخیر با رشد چشمگیر در صادرات محصولات خود بطور مستمر عنوان صادرکننده برتر را به خود اختصاص داده است.",
        "همواره کیفیت محصولات، رضایت مشتریان، توسعه پایدار و رعایت الزامات زیست‌محیطی را از مهم‌ترین اصول فعالیت خود دانسته و در مسیر توسعه بازارهای داخلی و بین‌المللی گام برمی‌دارد."
      ]
    },
    "en": {
      "title": "Company Profile – Exir Pouyan",
      "heading": "Company Profile",
      "paragraphs": [
        "With more than two decades of experience in the chemical industry, Exir Pouyan Company began operations in 1383 (2004) in Industrial Zone No. 2 of Arak, aiming to create employment, develop industrial self-sufficiency and supply the needs of domestic and regional markets, on an area of more than three hectares.",
        "Using technical knowledge and up-to-date equipment, the company works in the production of aliphatic and aromatic chemical solvents, glycols and light and heavy esters such as ethyl acetate, butyl acetate, methyl acetate, butyl glycol acetate and other chemical solvents.",
        "Exir Pouyan has institutionalized the honor of patent registration in product manufacturing and production operations with the help of its specialized colleagues. Thus, in recent years, after reviews by the Vice-Presidency for Science and Technology, it was recognized as a knowledge-based company, and in recent years, with significant export growth, it has continuously been recognized as a top exporter.",
        "The company has always considered product quality, customer satisfaction, sustainable development and compliance with environmental requirements among the most important principles of its activity and takes steps toward developing domestic and international markets."
      ]
    },
    "tr": {
      "title": "Şirket Özgeçmişi – Exir Pouyan",
      "heading": "Şirket Özgeçmişi",
      "paragraphs": [
        "Kimya sektöründe yirmi yılı aşkın deneyime sahip olan Exir Pouyan Şirketi, faaliyetlerine 1383 (2004) yılında Arak 2. Sanayi Bölgesi’nde istihdam yaratmak, sanayide kendine yeterliliği geliştirmek ve yerel ve bölgesel pazarların ihtiyaçlarını karşılamak amacıyla üç hektardan fazla bir alanda başlamıştır.",
        "Şirket, teknik bilgi ve güncel ekipmanlardan yararlanarak alifatik ve aromatik kimyasal çözücüler, glikoller ile etil asetat, bütil asetat, metil asetat, bütil glikol asetat ve diğer kimyasal çözücülerin üretimi alanında faaliyet göstermektedir.",
        "Exir Pouyan, uzman çalışanlarının yardımıyla ürün üretimi ve üretim operasyonlarında patent tescili onurunu kurumsallaştırmıştır. Bu nedenle son yıllarda Cumhurbaşkanlığı Bilim ve Teknoloji Başkanlığı tarafından yapılan incelemeler sonrasında bilgi tabanlı şirketler kapsamına alınmış ve son yıllarda ihracatındaki dikkat çekici büyümeyle sürekli olarak örnek ihracatçı unvanını elde etmiştir.",
        "Ürün kalitesini, müşteri memnuniyetini, sürdürülebilir kalkınmayı ve çevresel gerekliliklere uyumu her zaman faaliyetinin en önemli ilkeleri arasında saymış ve yerel ve uluslararası pazarları geliştirme yolunda ilerlemektedir.",
        "Şirket Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Профиль компании – Exir Pouyan",
      "heading": "Профиль компании",
      "paragraphs": [
        "Обладая более чем двадцатилетним опытом в химической промышленности, компания Exir Pouyan начала деятельность в 1383 году (2004) в промышленной зоне № 2 города Арак с целью создания рабочих мест, развития промышленного самообеспечения и удовлетворения потребностей внутреннего и региональных рынков на площади более трёх гектаров.",
        "Используя технические знания и современное оборудование, компания работает в области производства алифатических и ароматических химических растворителей, гликолей и лёгких и тяжёлых сложных эфиров, таких как этилацетат, бутилацетат, метилацетат, бутилгликольацетат и других химических растворителей.",
        "Exir Pouyan с помощью своих специализированных сотрудников закрепил почётное право регистрации патентов на производство продукции и производственные процессы. Поэтому в последние годы после проверок Управления науки и технологий при Президенте компания была признана компанией, основанной на знаниях, а в последние годы благодаря значительному росту экспорта постоянно получала звание лучшего экспортёра.",
        "Компания всегда считала качество продукции, удовлетворённость клиентов, устойчивое развитие и соблюдение экологических требований важнейшими принципами своей деятельности и продвигается по пути развития внутреннего и международного рынков."
      ]
    },
    "ar": {
      "title": "السيرة الذاتية للشركة – إكسير بويان",
      "heading": "السيرة الذاتية للشركة",
      "paragraphs": [
        "بخبرة تزيد على عقدين في صناعة المواد الكيميائية، بدأت شركة إكسير بويان نشاطها عام 1383 (2004) في المدينة الصناعية رقم 2 بمدينة أراك، بهدف توفير فرص العمل وتطوير الاكتفاء الصناعي وتلبية احتياجات الأسواق المحلية والإقليمية، على مساحة تزيد على ثلاثة هكتارات.",
        "وبالاستفادة من المعرفة التقنية والمعدات الحديثة، تعمل الشركة في إنتاج المذيبات الكيميائية الأليفاتية والعطرية والجليكولات والإسترات الخفيفة والثقيلة مثل إيثيل أسيتات وبوتيل أسيتات وميثيل أسيتات وبوتيل جليكول أسيتات وغيرها من المذيبات الكيميائية.",
        "أرست شركة إكسير بويان، بمساعدة زملائها المتخصصين، شرف تسجيل براءات الاختراع في إنتاج المنتجات وعمليات الإنتاج. ولذلك صُنِّفت في السنوات الأخيرة، بعد المراجعات التي أجرتها معاونية العلم والتكنولوجيا في رئاسة الجمهورية، ضمن الشركات القائمة على المعرفة، وفي السنوات الأخيرة حصلت باستمرار على لقب المصدِّر المتميز بفضل النمو الملحوظ في صادرات منتجاتها.",
        "واعتبرت دائمًا جودة المنتجات ورضا العملاء والتنمية المستدامة والالتزام بالمتطلبات البيئية من أهم مبادئ نشاطها، وتسير على طريق تطوير الأسواق المحلية والدولية."
      ]
    },
    "fa-af": {
      "title": "سوانح و پیشینه شرکت – اکسیرپویان",
      "heading": "سوانح و پیشینه شرکت",
      "paragraphs": [
        "شرکت صنایع کیمیاوی اکسیر پویان با بیش از دو دهه تجربه در صنعت مواد کیمیاوی، فعالیت خود را در سال ۱۳۸۳ در شهرک صنعتی نمبر ۲ اراک در مساحتی بیش از سه هکتار با هدف ایجاد اشتغال و تأمین نیازهای صنعتی بازارهای داخلی و منطقه‌ای آغاز کرد.",
        "این شرکت با بهره‌گیری از دانش تخنیکی و تجهیزات مدرن در بخش تولید حلال‌های آلیفاتیک، آروماتیک، گلیکول‌ها و استرهای سبک و سنگین فعالیت می‌نماید.",
        "اکسیر پویان با ثبت اختراع در فرآیندهای تولیدی و اخذ جواز رسمی شرکت دانش‌بنیان، در سال‌های اخیر به عنوان صادرکننده نمونه ملی شناخته شده و همکاری تجارتی مستمری با تجار افغانستان دارد.",
        "کیفیت تضمینی، رضایت مشتریان، انکشاف پایدار و رعایت معیارهای محیط زیستی از اصول اساسی فعالیت ما می‌باشد."
      ]
    },
    "tg": {
      "title": "Маълумотномаи ширкат – Эксир Пӯён",
      "heading": "Маълумотномаи ширкат",
      "paragraphs": [
        "Ширкати Эксир Пӯён бо зиёда аз бист сол таҷриба дар саноати кимиё фаъолияти худро соли 2004 дар минтақаи саноатии №2 шаҳри Арок дар майдони беш аз се гектар оғоз намудааст.",
        "Бо истифода аз технологияҳои муосир ва донишҳои техникӣ ширкат ҳалкунандаҳои органикӣ, гликолҳо ва эфирҳои сабуку вазнинро истеҳсол мекунад.",
        "Эксир Пӯён бо сабти ихтироот дар равандҳои истеҳсолӣ мақоми ширкати илмбунёдро соҳиб гардида, дар солҳои охир борҳо унвони содиркунандаи намунавиро ба даст овардааст.",
        "Сифати баланди маҳсулот, қаноатмандии мизоҷон ва риояи меъёрҳои экологӣ пояҳои асосии фаъолияти мо мебошанд."
      ]
    },
    "uz": {
      "title": "Kompaniya rezyumesi – Exir Pouyan",
      "heading": "Kompaniya rezyumesi",
      "paragraphs": [
        "Kimyo sanoatida yigirma yildan ortiq tajribaga ega Exir Pouyan kompaniyasi 2004-yilda Arak 2-sonli sanoat zonasida uch gektardan ortiq hududda faoliyatini boshlagan.",
        "Zamonaviy uskunalar va texnik bilimlar asosida kompaniya alifatik va aromatik erituvchilar, glikollar hamda etil, butil, metil asetat va BGA kabi efirlarni ishlab chiqaradi.",
        "Exir Pouyan ishlab chiqarish jarayonlarida patentlarni roʻyxatdan oʻtkazib, rasmiy ilmiy-innovatsion kompaniya maqomiga ega boʻldi va koʻp yillardan buyon namunaviy eksportchi unvonini qoʻlga kiritib kelmoqda.",
        "Mahsulot sifati, mijozlar mamnuniyati, barqaror rivojlanish va ekologik meʼyorlarga rioya qilish faoliyatimizning bosh tamoyillaridir."
      ]
    }
  },
  "company-vision": {
    "fa": {
      "title": "چشم‌انداز شرکت – اکسیرپویان",
      "heading": "چشم‌انداز شرکت",
      "paragraphs": [
        "چشم‌انداز شرکت اکسیر پویان تبدیل شدن به یکی از برندهای پیشرو و معتبر در حوزه صادرات هیدروکربن‌ها و حلال‌های شیمیایی در سطح منطقه و حضور مؤثر در بازارهای جهانی است. ما در پی آن هستیم که با توسعه مستمر زیرساخت‌های لجستیکی، ارتقای استانداردهای کیفی و گسترش شبکه همکاری‌های بین‌المللی، جایگاهی پایدار و قابل اعتماد در زنجیره تأمین جهانی کسب نماییم.",
        "اکسیر پویان آینده‌ای را ترسیم می‌کند که در آن، با بهره‌گیری از دانش تخصصی، نوآوری در فرآیندهای بازرگانی و استفاده از روش‌های نوین حمل‌ونقل و مدیریت صادرات، به الگویی موفق در تجارت بین‌الملل محصولات شیمیایی و هیدروکربنی تبدیل شود.",
        "ما بر این باوریم که توسعه پایدار، رعایت اصول حرفه‌ای، مسئولیت‌پذیری در قبال مشتریان و شرکای تجاری و ایجاد ارزش افزوده اقتصادی برای کشور، مسیر دستیابی به این چشم‌انداز را هموار می‌سازد. هدف نهایی ما ایجاد روابط بلندمدت، پایدار و مبتنی بر اعتماد با مشتریان در بازارهای منطقه‌ای و جهانی است."
      ]
    },
    "en": {
      "title": "Company Vision – Exir Pouyan",
      "heading": "Company Vision",
      "paragraphs": [
        "Exir Pouyan’s vision is to become one of the leading and reputable brands in the export of hydrocarbons and chemical solvents at the regional level and to have an effective presence in global markets. We seek to gain a stable and reliable position in the global supply chain by continuously developing logistics infrastructure, upgrading quality standards and expanding our international cooperation network.",
        "Exir Pouyan envisions a future in which, by leveraging specialized knowledge, innovation in commercial processes and the use of modern transportation and export management methods, it becomes a successful model in the international trade of chemical and hydrocarbon products.",
        "We believe that sustainable development, adherence to professional principles, responsibility toward customers and trading partners, and creating economic added value for the country pave the way to this vision. Our ultimate goal is to build long-term, sustainable and trust-based relationships with customers in regional and global markets."
      ]
    },
    "tr": {
      "title": "Şirket Vizyonu – Exir Pouyan",
      "heading": "Şirket Vizyonu",
      "paragraphs": [
        "Exir Pouyan’ın vizyonu, hidrokarbonlar ve kimyasal çözücüler ihracatında bölgesel düzeyde önde gelen ve güvenilir markalardan biri olmak ve küresel pazarlarda etkin bir varlık göstermektir. Lojistik altyapıyı sürekli geliştirerek, kalite standartlarını yükselterek ve uluslararası iş birliği ağını genişleterek küresel tedarik zincirinde istikrarlı ve güvenilir bir konum elde etmeyi hedefliyoruz.",
        "Exir Pouyan, uzman bilgi, ticari süreçlerde yenilik ve modern taşıma ve ihracat yönetimi yöntemlerinden yararlanarak kimyasal ve hidrokarbon ürünlerinin uluslararası ticaretinde başarılı bir model haline geleceği bir gelecek öngörmektedir.",
        "Sürdürülebilir kalkınma, mesleki ilkelere bağlılık, müşterilere ve ticari ortaklara karşı sorumluluk ve ülke için ekonomik katma değer yaratmanın bu vizyona ulaşma yolunu açtığına inanıyoruz. Nihai hedefimiz bölgesel ve küresel pazarlardaki müşterilerle uzun vadeli, sürdürülebilir ve güvene dayalı ilişkiler kurmaktır.",
        "Şirket Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Видение компании – Exir Pouyan",
      "heading": "Видение компании",
      "paragraphs": [
        "Видение Exir Pouyan — стать одним из ведущих и авторитетных брендов в экспорте углеводородов и химических растворителей на региональном уровне и обеспечить эффективное присутствие на мировых рынках. Мы стремимся занять стабильное и надёжное положение в глобальной цепочке поставок, постоянно развивая логистическую инфраструктуру, повышая стандарты качества и расширяя сеть международного сотрудничества.",
        "Exir Pouyan представляет будущее, в котором, используя специализированные знания, инновации в коммерческих процессах и современные методы транспортировки и управления экспортом, компания станет успешной моделью в международной торговле химической и углеводородной продукцией.",
        "Мы верим, что устойчивое развитие, соблюдение профессиональных принципов, ответственность перед клиентами и торговыми партнёрами и создание экономической добавленной стоимости для страны прокладывают путь к этому видению. Наша конечная цель — построить долгосрочные, устойчивые и основанные на доверии отношения с клиентами на региональных и мировых рынках."
      ]
    },
    "ar": {
      "title": "رؤية الشركة – إكسير بويان",
      "heading": "رؤية الشركة",
      "paragraphs": [
        "تتمثل رؤية شركة إكسير بويان في أن تصبح واحدة من العلامات التجارية الرائدة والموثوقة في مجال تصدير الهيدروكربونات والمذيبات الكيميائية على المستوى الإقليمي، وأن يكون لها حضور فاعل في الأسواق العالمية. ونسعى إلى كسب مكانة مستقرة وموثوقة في سلسلة التوريد العالمية من خلال التطوير المستمر للبنية التحتية اللوجستية والارتقاء بمعايير الجودة وتوسيع شبكة التعاون الدولي.",
        "ترسم إكسير بويان مستقبلًا تصبح فيه، بالاستفادة من المعرفة المتخصصة والابتكار في العمليات التجارية واستخدام أساليب النقل الحديثة وإدارة التصدير، نموذجًا ناجحًا في التجارة الدولية للمنتجات الكيميائية والهيدروكربونية.",
        "نؤمن بأن التنمية المستدامة والالتزام بالمبادئ المهنية والمسؤولية تجاه العملاء والشركاء التجاريين وخلق قيمة مضافة اقتصادية للبلاد تمهّد الطريق لتحقيق هذه الرؤية. وهدفنا النهائي بناء علاقات طويلة الأمد ومستدامة قائمة على الثقة مع العملاء في الأسواق الإقليمية والعالمية."
      ]
    },
    "fa-af": {
      "title": "دورنما و اهداف شرکت – اکسیرپویان",
      "heading": "دورنما و اهداف شرکت",
      "paragraphs": [
        "دورنمای شرکت اکسیر پویان تبدیل شدن به یکی از معتبرترین برندهای تأمین‌کننده هایدروکربن‌ها و حلال‌های کیمیاوی در سطح منطقه، افغانستان، آسیای مرکزی و بازارهای جهانی است.",
        "ما با گسترش زیرساخت‌های ترانسپورتی زمینی و ریلی، ارتقای معیارهای کیفی و تقویت روابط با شرکای تجارتی در هرات و کابل، جایگاهی پایدار و مطمئن در زنجیره تأمین منطقه ایجاد می‌نماییم.",
        "هدف نهایی ما ایجاد همکاری‌های طولانی‌مدت، شفاف و مبتنی بر اعتماد با مشتریان و فابریکه‌های تولیدی در سطح منطقه و جهان است."
      ]
    },
    "tg": {
      "title": "Дурнамои ширкат – Эксир Пӯён",
      "heading": "Дурнамои ширкат",
      "paragraphs": [
        "Дурнамои ширкати Эксир Пӯён табдил ёфтан ба яке аз брендҳои пешсаф ва боэътимод дар содироти карбогидридҳо ва ҳалкунандаҳои кимиёвӣ дар сатҳи минтақа ва бозорҳои ҷаҳонӣ мебошад.",
        "Бо рушди инфрасохтори логистикӣ, баланд бардоштани стандартҳои сифат ва васеъ кардани шабакаи ҳамкориҳои байналмилалӣ мо мавқеи устуворро дар занҷираи таъминоти Осиёи Марказӣ таъмин мекунем.",
        "Мақсади ниҳоии мо бунёди муносибатҳои дарозмуддат, шаффоф ва ба эътимод асосёфта бо мизоҷон дар Тоҷикистон ва кишварҳои минтақа аст."
      ]
    },
    "uz": {
      "title": "Kompaniya istiqboli – Exir Pouyan",
      "heading": "Kompaniya istiqboli",
      "paragraphs": [
        "Exir Pouyan kompaniyasining strategik maqsadi — mintaqa va jahon bozorlarida uglevodorodlar hamda kimyoviy erituvchilar eksporti boʻyicha yetakchi va ishonchli brendlardan biriga aylanishdir.",
        "Logistika infratuzilmasini doimiy rivojlantirish, sifat standartlarini oshirish va xalqaro hamkorlik tarmogʻini kengaytirish orqali global taʼminot zanjirida barqaror oʻrin egallashga intilamiz.",
        "Yakuniy maqsadimiz Oʻzbekiston, Markaziy Osiyo va xalqaro bozorlardagi mijozlar bilan uzoq muddatli, oʻzaro ishonchga asoslangan hamkorlikni yoʻlga qoʻyishdir."
      ]
    }
  },
  "export": {
    "fa": {
      "title": "صادرات – اکسیرپویان",
      "heading": "صادرات",
      "paragraphs": [
        "شرکت اکسیر پویان با حضور فعال و مستمر در عرصه صادرات، یکی از مجموعه‌های پیشرو در زمینه عرضه انواع هیدروکربن‌های سبک و سنگین، اتیل استات، بوتیل استات، متیل استات و سایر حلال‌های شیمیایی به بازارهای منطقه‌ای به شمار می‌رود. این شرکت طی سال‌های گذشته با اتکا به توانمندی‌های تخصصی، شبکه تأمین گسترده و رویکردی مبتنی بر کیفیت و تعهد حرفه‌ای، موفق به توسعه صادرات خود به کشورهایی نظیر عراق، افغانستان، پاکستان،ازبکستان،ارمنستان،آذربایجان،امارات ، ترکیه و سایر کشورهای منطقه شده است.",
        "عملکرد موفق و پایدار اکسیر پویان در حوزه تجارت بین‌الملل، منجر به کسب عنوان صادرکننده نمونه در سال‌های گذشته گردیده که بیانگر اعتماد شرکای تجاری و پایبندی این مجموعه به استانداردهای کیفی و تعهدات بین‌المللی است.",
        "در حوزه صادرات محصولات ، رعایت استانداردهای ایمنی، انطباق با الزامات بین‌المللی و مدیریت دقیق فرآیندهای حمل‌ونقل از اهمیت بالایی برخوردار است. اکسیر پویان با نظارت مستمر بر مشخصات فنی محصولات، انجام کنترل‌های کیفی دقیق و بهره‌گیری از شیوه‌های استاندارد بسته‌بندی و حمل، تلاش می‌کند تا محصولات خود را با بالاترین سطح اطمینان و کیفیت به مشتریان عرضه نماید.",
        "هدف اصلی ما، توسعه پایدار و گسترش حضور در بازارهای منطقه‌ای و جهانی است؛ به گونه‌ای که ضمن ایجاد ارزش افزوده اقتصادی برای کشور، رضایت پایدار و همکاری‌های بلندمدت با مشتریان بین‌المللی را محقق سازیم. ما باور داریم که شفافیت، تعهد، سرعت در اجرا و حفظ کیفیت، ارکان اصلی موفقیت در تجارت بین‌الملل هستند.",
        "در راستای توسعه زیرساخت‌های صادراتی و افزایش بهره‌وری در زنجیره تأمین، در سال ۱۴۰۴ صادرات ریلی نیز به سبد خدمات این شرکت افزوده شد و نخستین محموله‌های صادراتی ریلی با موفقیت به مقصد کشورهای هدف ارسال گردید. این اقدام گامی مؤثر در جهت کاهش هزینه‌های لجستیکی، افزایش سرعت تحویل و تنوع‌بخشی به روش‌های حمل‌ونقل بین‌المللی محسوب می‌شود.",
        "اکسیر پویان با نگاه آینده‌محور و رویکردی مبتنی بر همکاری‌های پایدار، در مسیر تقویت جایگاه خود به عنوان یکی از شرکت‌های فعال و معتبر در صادرات محصولات شیمیایی و هیدروکربنی، به حرکت خود ادامه می‌دهد."
      ]
    },
    "en": {
      "title": "Exports – Exir Pouyan",
      "heading": "Exports",
      "paragraphs": [
        "With an active and continuous presence in exports, Exir Pouyan Company is one of the leading groups supplying light and heavy hydrocarbons, ethyl acetate, butyl acetate, methyl acetate and other chemical solvents to regional markets. In recent years, relying on its specialized capabilities, extensive supply network and a quality- and commitment-driven approach, the company has expanded its exports to countries such as Iraq, Afghanistan, Pakistan, Uzbekistan, Armenia, Azerbaijan, the UAE, Turkey and other regional countries.",
        "Exir Pouyan’s successful and sustained performance in international trade has led to its recognition as a top exporter in recent years, reflecting the trust of its trading partners and the company’s adherence to quality standards and international commitments.",
        "In product exports, compliance with safety standards, conformity with international requirements and precise management of transportation processes are of great importance. By continuously monitoring product specifications, performing precise quality controls and using standard packaging and shipping methods, Exir Pouyan strives to supply its products to customers with the highest level of reliability and quality.",
        "Our main goal is sustainable development and expanding our presence in regional and global markets, so that while creating economic added value for the country, we achieve lasting satisfaction and long-term cooperation with international customers. We believe that transparency, commitment, speed of execution and maintaining quality are the main pillars of success in international trade.",
        "To develop export infrastructure and increase efficiency in the supply chain, rail exports were added to the company’s services in 1404 (2025), and the first rail export shipments were successfully sent to target countries. This measure is an effective step toward reducing logistics costs, increasing delivery speed and diversifying international transportation methods.",
        "With a forward-looking vision and an approach based on sustainable cooperation, Exir Pouyan continues to strengthen its position as one of the active and reputable companies in the export of chemical and hydrocarbon products."
      ]
    },
    "tr": {
      "title": "İhracat – Exir Pouyan",
      "heading": "İhracat",
      "paragraphs": [
        "İhracat alanında aktif ve sürekli varlığıyla Exir Pouyan Şirketi, hafif ve ağır hidrokarbonlar, etil asetat, bütil asetat, metil asetat ve diğer kimyasal çözücüleri bölge pazarlarına sunan önde gelen gruplardan biridir. Şirket, son yıllarda uzmanlık kapasiteleri, geniş tedarik ağı ve kalite ile profesyonel bağlılığa dayalı yaklaşımıyla ihracatını Irak, Afganistan, Pakistan, Özbekistan, Ermenistan, Azerbaycan, BAE, Türkiye ve diğer bölge ülkelerine genişletmeyi başarmıştır.",
        "Exir Pouyan’ın uluslararası ticaretteki başarılı ve istikrarlı performansı, son yıllarda örnek ihracatçı unvanını kazanmasını sağlamıştır; bu da ticari ortakların güvenini ve şirketin kalite standartlarına ve uluslararası taahhütlere bağlılığını göstermektedir.",
        "Ürün ihracatında güvenlik standartlarına uyum, uluslararası gerekliliklere uygunluk ve taşıma süreçlerinin titiz yönetimi büyük önem taşır. Exir Pouyan, ürün spesifikasyonlarını sürekli izleyerek, titiz kalite kontrolleri yaparak ve standart ambalajlama ve sevkiyat yöntemlerini kullanarak ürünlerini müşterilere en yüksek güvenilirlik ve kalite düzeyinde sunmaya çalışmaktadır.",
        "Ana hedefimiz sürdürülebilir kalkınma ve bölgesel ve küresel pazarlardaki varlığımızı genişletmektir; öyle ki ülke için ekonomik katma değer yaratırken uluslararası müşterilerle kalıcı memnuniyet ve uzun vadeli iş birlikleri gerçekleştirelim. Şeffaflık, bağlılık, uygulama hızı ve kaliteyi korumanın uluslararası ticarette başarının temel unsurları olduğuna inanıyoruz.",
        "İhracat altyapısını geliştirmek ve tedarik zincirinde verimliliği artırmak amacıyla 1404 (2025) yılında demiryolu ihracatı da şirketin hizmet portföyüne eklendi ve ilk demiryolu ihracat sevkiyatları hedef ülkelere başarıyla gönderildi. Bu adım, lojistik maliyetlerini azaltma, teslimat hızını artırma ve uluslararası taşıma yöntemlerini çeşitlendirme yönünde etkili bir adımdır.",
        "Exir Pouyan, ileriye dönük vizyonu ve sürdürülebilir iş birliklerine dayalı yaklaşımıyla kimyasal ve hidrokarbon ürünleri ihracatında aktif ve güvenilir şirketlerden biri olarak konumunu güçlendirme yolunda ilerlemeye devam etmektedir.",
        "Şirket Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Экспорт – Exir Pouyan",
      "heading": "Экспорт",
      "paragraphs": [
        "Активно и постоянно присутствуя в сфере экспорта, компания Exir Pouyan является одной из ведущих групп, поставляющих лёгкие и тяжёлые углеводороды, этилацетат, бутилацетат, метилацетат и другие химические растворители на региональные рынки. За последние годы, опираясь на свои профессиональные возможности, широкую сеть поставок и подход, основанный на качестве и профессиональной ответственности, компания расширила экспорт в такие страны, как Ирак, Афганистан, Пакистан, Узбекистан, Армения, Азербайджан, ОАЭ, Турция и другие страны региона.",
        "Успешная и стабильная деятельность Exir Pouyan в международной торговле привела к получению звания образцового экспортёра в последние годы, что отражает доверие торговых партнёров и приверженность компании стандартам качества и международным обязательствам.",
        "В экспорте продукции большое значение имеют соблюдение стандартов безопасности, соответствие международным требованиям и точное управление транспортными процессами. Постоянно контролируя технические характеристики продукции, проводя точный контроль качества и используя стандартные методы упаковки и отгрузки, Exir Pouyan стремится поставлять свою продукцию клиентам с высочайшим уровнем надёжности и качества.",
        "Наша главная цель — устойчивое развитие и расширение присутствия на региональных и мировых рынках, чтобы, создавая экономическую добавленную стоимость для страны, добиваться устойчивой удовлетворённости и долгосрочного сотрудничества с международными клиентами. Мы верим, что прозрачность, ответственность, скорость исполнения и поддержание качества являются основными столпами успеха в международной торговле.",
        "В целях развития экспортной инфраструктуры и повышения эффективности цепочки поставок в 1404 году (2025) в услуги компании был добавлен железнодорожный экспорт, и первые экспортные железнодорожные партии были успешно отправлены в целевые страны. Этот шаг является эффективным в направлении снижения логистических затрат, повышения скорости доставки и диверсификации методов международных перевозок.",
        "Обладая перспективным видением и подходом, основанным на устойчивом сотрудничестве, Exir Pouyan продолжает укреплять свои позиции одной из активных и авторитетных компаний в экспорте химической и углеводородной продукции."
      ]
    },
    "ar": {
      "title": "التصدير – إكسير بويان",
      "heading": "التصدير",
      "paragraphs": [
        "بحضورها الفاعل والمستمر في مجال التصدير، تُعد شركة إكسير بويان من المجموعات الرائدة في توريد الهيدروكربونات الخفيفة والثقيلة وإيثيل أسيتات وبوتيل أسيتات وميثيل أسيتات وغيرها من المذيبات الكيميائية إلى الأسواق الإقليمية. وقد نجحت الشركة خلال السنوات الماضية، بالاعتماد على قدراتها المتخصصة وشبكة التوريد الواسعة ونهجها القائم على الجودة والالتزام المهني، في توسيع صادراتها إلى دول مثل العراق وأفغانستان وباكستان وأوزبكستان وأرمينيا وأذربيجان والإمارات وتركيا وغيرها من دول المنطقة.",
        "الأداء الناجح والمستقر لشركة إكسير بويان في التجارة الدولية أدى إلى حصولها على لقب المصدِّر النموذجي في السنوات الماضية، مما يعكس ثقة شركائها التجاريين والتزام الشركة بالمعايير النوعية والالتزامات الدولية.",
        "في مجال تصدير المنتجات، تُعد الالتزام بمعايير السلامة والتوافق مع المتطلبات الدولية والإدارة الدقيقة لعمليات النقل ذات أهمية كبيرة. وتحرص شركة إكسير بويان من خلال المراقبة المستمرة للمواصفات الفنية للمنتجات وإجراء مراقبة جودة دقيقة واستخدام أساليب التغليف والشحن المعيارية على توريد منتجاتها للعملاء بأعلى مستوى من الموثوقية والجودة.",
        "هدفنا الرئيسي هو التنمية المستدامة وتوسيع حضورنا في الأسواق الإقليمية والعالمية، بحيث نحقق، إلى جانب خلق قيمة مضافة اقتصادية للبلاد، رضا مستدامًا وتعاونًا طويل الأمد مع العملاء الدوليين. ونؤمن بأن الشفافية والالتزام وسرعة التنفيذ والحفاظ على الجودة هي الأركان الرئيسية للنجاح في التجارة الدولية.",
        "في إطار تطوير البنية التحتية للتصدير وزيادة الكفاءة في سلسلة التوريد، أُضيف التصدير عبر السكك الحديدية إلى خدمات الشركة عام 1404 (2025)، وأُرسلت أولى شحنات التصدير عبر السكك الحديدية بنجاح إلى الدول المستهدفة. وتُعد هذه الخطوة خطوة فعالة نحو تقليل تكاليف الخدمات اللوجستية وزيادة سرعة التسليم وتنويع أساليب النقل الدولي.",
        "وبنظرة استشرافية ونهج قائم على التعاون المستدام، تواصل شركة إكسير بويان تعزيز مكانتها كواحدة من الشركات النشطة والموثوقة في تصدير المنتجات الكيميائية والهيدروكربونية."
      ]
    },
    "fa-af": {
      "title": "صادرات به افغانستان و منطقه – اکسیرپویان",
      "heading": "صادرات به افغانستان و منطقه",
      "paragraphs": [
        "شرکت اکسیر پویان یکی از پیشگامان صادرات هایدروکربن‌های سبک و سنگین، اتیل استات، بوتیل استات، متیل استات و سایر حلال‌های کیمیاوی به افغانستان، ازبکستان، تاجیکستان، عراق، پاکستان، ترکیه و امارات می‌باشد.",
        "در بخش تجارت با افغانستان، اموال شرکت بصورت منظم از طریق گمرکات اسلام‌قلعه، تورغندی، میلک و خطوط ریلی خواف–هرات به تجار و کارخانه‌های کابل، هرات، قندهار و مزار شریف ارسال می‌گردد.",
        "تمامی محموله‌های صادراتی دارای برگه آنالیز لابراتواری (COA) و برگه اطلاعات ایمنی (MSDS) بوده و با بسته‌بندی استاندارد تانکر، IBC و بشکه تحویل داده می‌شوند.",
        "با راه‌اندازی صادرات ریلی در سال ۱۴۰۴، سرعت انتقال اموال و صرفه‌جویی در مصارف ترانسپورتی برای مشتریان صادراتی دوچندان شده است."
      ]
    },
    "tg": {
      "title": "Содирот – Эксир Пӯён",
      "heading": "Содирот",
      "paragraphs": [
        "Ширкати Эксир Пӯён яке аз пешсафони содироти карбогидридҳои сабуку вазнин, этилацетат, бутилацетат, метилацетат ва дигар ҳалкунандаҳои кимиёвӣ ба Тоҷикистон, Ӯзбекистон, Афғонистон, Ироқ, Туркия ва кишварҳои минтақа мебошад.",
        "Иҷрои бомуваффақият дар тиҷорати байналмилалӣ боис гардид, ки ширкат борҳо унвони содиркунандаи намунавиро соҳиб шавад.",
        "Тамоми маҳсулоти содиротӣ дар зарфҳои стандартӣ бо шиносномаи сифат ва назорати дақиқи лабораторӣ интиқол дода мешаванд.",
        "Соли 2025 ба хадамоти содиротии ширкат интиқоли роҳи оҳан низ илова гардид, ки суръати таҳвилро ба кишварҳои Осиёи Марказӣ афзоиш дод ва хароҷоти нақлиётиро кам кард."
      ]
    },
    "uz": {
      "title": "Eksport – Exir Pouyan",
      "heading": "Eksport",
      "paragraphs": [
        "Exir Pouyan kompaniyasi yengil va ogʻir uglevodorodlar, etil asetat, butil asetat, metil asetat va boshqa kimyoviy erituvchilarni Oʻzbekiston, Tojikiston, Afgʻoniston, Iroq, Turkiya, Ozarbayjon va BAA kabi mintaqa mamlakatlariga eksport qiluvchi yetakchi korxonalardan biridir.",
        "Xalqaro savdodagi barqaror faoliyati natijasida kompaniya koʻp yillar davomida namunaviy eksportchi unvoniga sazovor boʻlgan.",
        "Barcha eksport yuklari laboratoriya tahlil sertifikati (COA) va xavfsizlik pasporti (MSDS) bilan taʼminlanib, xalqaro tashish meʼyorlariga muvofiq yetkazib beriladi.",
        "2025-yilda kompaniya xizmatlariga temir yoʻl eksporti ham qoʻshilib, Markaziy Osiyo mamlakatlariga ilk temir yoʻl vagonlari muvaffaqiyatli joʻnatildi va logistika xarajatlari sezilarli darajada kamaytirildi."
      ]
    }
  },
  "hse": {
    "fa": {
      "title": "واحد ایمنی وآتش نشانی – HSE – اکسیرپویان",
      "heading": "واحد ایمنی وآتش نشانی – HSE",
      "paragraphs": [
        "واحد ایمنی وآتش نشانی -HSE",
        "رعایت اصول ایمنی وبهداشت حرفه ای به عنوان دو رکن اساسی در ایجاد محیطی سالم و بی خطر یک ضرورت است . شرکت دانش بنیان اکسیر پویان نیز با داشتن 20 سال سابقه ، از ابتدا تا کنون این دو اصل را از اولویتهای خود قرار داده و همسو با افزایش سطح کیفی و کمی تولید به حفظ و صیانت از سلامتی نیروی کار خود توجه داشته است . لذا این شرکت با در نظر گرفتن خط مشی  HSE در راستای سیاست های حوزه سلامت شاغلین ، ایمنی ،محیط زیست ومدیریت منابع انرژی تمام سعی و تلاش خود را بر این قرارداده تا به نحو احسن در این مسیر گام نهاده وتلاش جهت نیل به این مهم را وظیفه تمام افراد شاغل در مجتمع نموده است تا نسبت به این خط مشی التزام و تعهد داشته و نسبت به آن مسئولیت پذیر باشند .به همین جهت جلوگیری از حوادث و کاهش خسارات ناشی از آن، وظیفه‌ای مهم و اساسی است که واحد ایمنی وآتش نشانی شرکت دانش بنیان اکسیر پویان با بهره‌گیری از کادری مجرب با نگرش پیشگیرانه در بخش ایمنی و کنترل سطوح و انواع مختلف شرایط اضطراری به مقابله با آن می‌پردازد، واحد ایمنی برای نیل به هدف « حادثه صفر» مجموعه‌ای از وظایف سازمانی را با مشارکت تمامی گروه های عملیاتی و ستادی به اجرا می گذارد."
      ]
    },
    "en": {
      "title": "Safety and Fire Department – HSE – Exir Pouyan",
      "heading": "Safety and Fire Department – HSE",
      "paragraphs": [
        "Observing safety and occupational health principles as two fundamental pillars in creating a healthy and safe environment is essential. With 20 years of experience, Exir Pouyan has prioritized these two principles from the beginning and, alongside increasing production quality and quantity, has paid attention to protecting the health of its workforce. By adopting an HSE policy in line with occupational health, safety, environment and energy resource management policies, the company has made every effort to move effectively in this direction and has made it the duty of all personnel to be committed and responsible toward this policy. Preventing accidents and reducing their resulting losses is therefore an important and fundamental task that Exir Pouyan’s safety and fire department carries out with an experienced team and a preventive approach in safety and control of various emergency conditions. To achieve the goal of ‘zero accidents’, the safety unit implements a set of organizational duties with the participation of all operational and staff groups."
      ]
    },
    "tr": {
      "title": "İş Güvenliği ve İtfaiye Birimi – HSE – Exir Pouyan",
      "heading": "İş Güvenliği ve İtfaiye Birimi – HSE",
      "paragraphs": [
        "İş güvenliği ve iş sağlığı ilkelerine uyum, sağlıklı ve güvenli bir ortam yaratmada iki temel unsurdur. 20 yıllık deneyime sahip Exir Pouyan, bu iki ilkeyi başından beri öncelikleri arasına almış ve üretimin nitelik ve niceliğini artırırken çalışanlarının sağlığını korumaya önem vermiştir. Şirket, çalışan sağlığı, güvenlik, çevre ve enerji kaynakları yönetimi politikaları doğrultusunda bir HSE politikası benimseyerek bu yolda etkin adımlar atmaya çalışmış ve bu politikaya bağlılık ve sorumluluğu tüm tesis çalışanlarının görevi haline getirmiştir. Bu nedenle kazaları önlemek ve bunlardan kaynaklanan kayıpları azaltmak, Exir Pouyan’ın güvenlik ve itfaiye biriminin deneyimli kadrosu ve güvenlik alanında önleyici yaklaşımıyla çeşitli acil durum koşullarını kontrol altına alarak yerine getirdiği önemli ve temel bir görevdir. Güvenlik birimi ‘sıfır kaza’ hedefine ulaşmak için tüm operasyonel ve idari grupların katılımıyla bir dizi kurumsal görevi uygulamaktadır.",
        "Şirket Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Отдел охраны труда и пожарной безопасности – HSE – Exir Pouyan",
      "heading": "Отдел охраны труда и пожарной безопасности – HSE",
      "paragraphs": [
        "Соблюдение принципов безопасности и гигиены труда как двух основополагающих элементов создания здоровой и безопасной среды является необходимостью. Обладая 20-летним опытом, компания Exir Pouyan с самого начала поставила эти два принципа в число своих приоритетов и наряду с повышением качества и объёмов производства уделяла внимание сохранению здоровья своих работников. Приняв политику HSE в соответствии с политиками в области здоровья работающих, безопасности, охраны окружающей среды и управления энергоресурсами, компания приложила все усилия, чтобы эффективно продвигаться в этом направлении, и сделала приверженность этой политике и ответственность за неё обязанностью всех работников комплекса. Поэтому предотвращение аварий и снижение вызванных ими потерь является важной и основной задачей, которую отдел безопасности и пожарной охраны Exir Pouyan выполняет с опытным персоналом и профилактическим подходом в области безопасности и контроля различных видов чрезвычайных ситуаций. Для достижения цели «ноль аварий» отдел безопасности реализует комплекс организационных задач при участии всех оперативных и административных групп."
      ]
    },
    "ar": {
      "title": "قسم السلامة والإطفاء – HSE – إكسير بويان",
      "heading": "قسم السلامة والإطفاء – HSE",
      "paragraphs": [
        "قسم السلامة والإطفاء – HSE1",
        "إن الالتزام بمبادئ السلامة والصحة المهنية كركنين أساسيين لخلق بيئة صحية وآمنة يُعد ضرورة. وبخبرة تبلغ 20 عامًا، وضعت شركة إكسير بويان هذين المبدأين في مقدمة أولوياتها منذ البداية، وإلى جانب زيادة جودة الإنتاج وكميته اهتمت بالحفاظ على صحة قوتها العاملة. ولذلك اعتمدت الشركة سياسة HSE تماشيًا مع سياسات مجال صحة العاملين والسلامة والبيئة وإدارة موارد الطاقة، وبذلت قصارى جهدها للسير على هذا الطريق على النحو الأمثل، وجعلت الالتزام بهذه السياسة والمسؤولية عنها واجبًا على جميع العاملين في المجمع. ولهذا فإن منع الحوادث وتقليل الخسائر الناتجة عنها واجب مهم وأساسي يقوم به قسم السلامة والإطفاء في شركة إكسير بويان بكادر خبير ونهج وقائي في مجال السلامة والتحكم في مختلف مستويات وأنواع الحالات الطارئة. ولتحقيق هدف «صفر حوادث» ينفذ قسم السلامة مجموعة من المهام التنظيمية بمشاركة جميع المجموعات التشغيلية والإدارية."
      ]
    },
    "fa-af": {
      "title": "بخش ایمنی، صحت و اطفائیه (HSE) – اکسیرپویان",
      "heading": "بخش ایمنی، صحت و اطفائیه – HSE",
      "paragraphs": [
        "رعایت اصول ایمنی و صحت شغلی دو رکن اساسی در ایجاد محیط کار مصئون و سالم است. شرکت دانش‌بنیان اکسیر پویان با بیش از ۲۰ سال سابقه، حفاظت از جان کارمندان و حفظ محیط زیست را در صدر اولویت‌های خود قرار داده است.",
        "واحد ایمنی و اطفائیه مجتمع با تیم مجرب و تجهیزات مدرن، برنامه‌های پیشگیرانه و کنترول شرایط اضطراری را برای دستیابی به هدف «حادثه صفر» در تمامی خطوط تولیدی و مخازن تطبیق می‌نماید."
      ]
    },
    "tg": {
      "title": "Шӯъбаи бехатарӣ ва сӯхторхомӯшкунӣ (HSE) – Эксир Пӯён",
      "heading": "Бехатарӣ, тандурустӣ ва муҳити зист (HSE)",
      "paragraphs": [
        "Риояи принсипҳои бехатарӣ ва гигиенаи меҳнат асоси ташкили муҳити кории солим ва бехатар мебошад. Ширкати Эксир Пӯён бо таҷрибаи 20-сола ҳифзи саломатии кормандон ва муҳити зистро афзалияти аввалиндараҷа медонад.",
        "Шӯъбаи бехатарӣ ва сӯхторхомӯшкунӣ бо дастаи ботаҷриба барои ноил шудан ба ҳадафи «сифр садама» дар тамоми бахшҳои истеҳсолӣ чорабиниҳои пешгирикунанда мегузаронад."
      ]
    },
    "uz": {
      "title": "Mehnat muhofazasi va yongʻin xavfsizligi (HSE) – Exir Pouyan",
      "heading": "Mehnat muhofazasi va ekologiya (HSE)",
      "paragraphs": [
        "Xavfsizlik va mehnat gigiyenasi tamoyillariga rioya qilish sogʻlom ish muhitini yaratishning asosiy shartidir. Exir Pouyan 20 yillik faoliyati davomida xodimlar salomatligi va atrof-muhitni muhofaza qilishni ustuvor vazifa sifatida belgilagan.",
        "Zavodning xavfsizlik va yongʻinga qarshi boʻlimi «nol baxtsiz hodisa» maqsadiga erishish uchun barcha ishlab chiqarish boʻlinmalarida profilaktika va favqulodda vaziyatlarni nazorat qilish ishlarini muntazam amalga oshiradi."
      ]
    }
  },
  "message-of-ceo": {
    "fa": {
      "title": "پیام مدیر عامل – اکسیرپویان",
      "heading": "پیام مدیر عامل",
      "paragraphs": [
        "پیام مدیرعامل",
        "بنام خالق هستی",
        "در دنیای فراصنعت امروز؛ شرکت هایی در عرصه رقابت موفق اند که خلاقیت و نوآوری را سرلوحه کار خود قرار داده و انعطاف در مقابل تغییرات صنعت و محیط را به عنوان بخشی از کسب و کار خویش قلمداد می کنند. اگر امروز از شرکت دانش بنیان اکسیرپویان به عنوان نماد پیشرو در عرصه صنایع شیمیایی در بخش خصـوصی یاد می شود، به یاری حضـرت حق و تلاش بی وقفه مدیران و کارکـنان این شرکت در طول دو دهه فعـالیت خود می باشد.",
        "بی شک حفظ ره آورد گذشته و همسویی با چالش های پیش رو نیازمند نگرشی جامع به تمامی عوامل پیش برنده ، ارتقای مستمر کیفی و کمی محصولات، بهره گیری از دانش و فن آوری های نوین و تلاش مضاعف تمامی همکاران شرکت می باشد. امروزه در آستانه دهه سوم فعالیت، شرکت دانش بنیان اکسیرپویان در جهت همسویی با تحولات صنعت محصولات شیمیایی و برآورد نیاز مشتریان عزیز، حضور مؤثر در بازارهای بین المللی و منطقه ای را شروع کرده و گام بلندی در این عرصه خواهد برداشت.",
        "امید است با اتکا به خداوند سبحان و همراهی و پشتکاری تمامی کارکنان سخت کوش بتوانیم نقش موثری را در عرصه تولیدات میهن عزیزمان بر عهده بگیریم.",
        "محمودرضا نیک خلق"
      ]
    },
    "en": {
      "title": "CEO Message – Exir Pouyan",
      "heading": "CEO Message",
      "paragraphs": [
        "In the name of the Creator of the Universe",
        "In today’s post-industrial world, companies succeed in competition by putting creativity and innovation at the forefront and treating flexibility toward industry and environmental changes as part of their business. If Exir Pouyan is today recognized as a leading symbol in the private chemical industry sector, it is thanks to divine grace and the tireless efforts of the company’s managers and staff over two decades of activity.",
        "Undoubtedly, preserving past achievements and aligning with upcoming challenges require a comprehensive view of all driving factors, continuous qualitative and quantitative improvement of products, use of modern knowledge and technologies, and extra effort by all company colleagues. Today, on the threshold of its third decade of activity, Exir Pouyan has begun an effective presence in international and regional markets in line with developments in the chemical products industry and the needs of dear customers, and will take a major step in this field.",
        "We hope that, relying on God Almighty and with the companionship and dedication of all hardworking employees, we can play an effective role in the production sector of our beloved homeland.",
        "Mahmoud Reza Nikhlaq"
      ]
    },
    "tr": {
      "title": "Genel Müdürün Mesajı – Exir Pouyan",
      "heading": "Genel Müdürün Mesajı",
      "paragraphs": [
        "Varlıkların Yaratıcısının Adıyla",
        "Günümüzün sanayi sonrası dünyasında şirketler, yaratıcılığı ve yeniliği işlerinin başına koyarak ve sanayi ile çevresel değişimlere karşı esnekliği işlerinin bir parçası sayarak rekabette başarılı olurlar. Bugün Exir Pouyan özel sektör kimya sanayisinde öncü bir simge olarak anılıyorsa bu, Yüce Allah’ın yardımı ve şirketin yöneticilerinin ve çalışanlarının yirmi yıllık faaliyeti boyunca gösterdikleri aralıksız çabalar sayesindedir.",
        "Şüphesiz geçmiş kazanımları korumak ve önümüzdeki zorluklarla uyum sağlamak, tüm itici faktörlere kapsamlı bir bakışı, ürünlerin sürekli nitelik ve nicelik iyileştirmesini, modern bilgi ve teknolojilerden yararlanmayı ve tüm şirket çalışanlarının ek çabasını gerektirir. Bugün faaliyetinin üçüncü on yılının eşiğinde Exir Pouyan, kimyasal ürünler sanayisindeki gelişmelere ve değerli müşterilerin ihtiyaçlarına uygun olarak uluslararası ve bölgesel pazarlarda etkin bir varlık göstermeye başlamış ve bu alanda büyük bir adım atacaktır.",
        "Yüce Allah’a güvenerek ve tüm gayretli çalışanların dayanışması ve özverisiyle sevgili vatanımızın üretim alanında etkili bir rol oynayabileceğimizi umuyoruz.",
        "Mahmud Rıza Nikhlak",
        "Şirket Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Послание генерального директора – Exir Pouyan",
      "heading": "Послание генерального директора",
      "paragraphs": [
        "Во имя Творца вселенной",
        "В сегодняшнем постиндустриальном мире в конкурентной борьбе побеждают компании, которые ставят во главу угла творчество и инновации и считают гибкость по отношению к изменениям отрасли и окружающей среды частью своего бизнеса. Если сегодня Exir Pouyan называют ведущим символом в частном секторе химической промышленности, это благодаря помощи Всевышнего и неустанным усилиям руководителей и сотрудников компании за два десятилетия её деятельности.",
        "Несомненно, сохранение прошлых достижений и соответствие предстоящим вызовам требуют всестороннего взгляда на все движущие факторы, постоянного повышения качества и объёмов продукции, использования современных знаний и технологий и дополнительных усилий всех коллег компании. Сегодня, на пороге третьего десятилетия деятельности, Exir Pouyan начал эффективное присутствие на международных и региональных рынках в соответствии с изменениями в индустрии химической продукции и потребностями дорогих клиентов и сделает большой шаг в этом направлении.",
        "Мы надеемся, что, полагаясь на Всевышнего и благодаря поддержке и самоотверженности всех трудолюбивых сотрудников, мы сможем сыграть эффективную роль в производственной сфере нашей любимой родины.",
        "Махмуд Реза Никхлак"
      ]
    },
    "ar": {
      "title": "رسالة المدير التنفيذي – إكسير بويان",
      "heading": "رسالة المدير التنفيذي",
      "paragraphs": [
        "باسم خالق الوجود",
        "في عالم ما بعد الصناعة اليوم، تنجح الشركات في المنافسة التي تضع الإبداع والابتكار في مقدمة أعمالها وتعتبر المرونة أمام تغيرات الصناعة والبيئة جزءًا من أعمالها. وإذا كانت شركة إكسير بويان تُذكر اليوم كنموذج رائد في قطاع الصناعات الكيميائية الخاص، فذلك بعون الله والجهود الدؤوبة لمديري الشركة وعامليها على مدى عقدين من النشاط.",
        "مما لا شك فيه أن الحفاظ على مكتسبات الماضي والتماشي مع التحديات المقبلة يتطلبان نظرة شاملة إلى جميع العوامل الدافعة، والتحسين المستمر النوعي والكمي للمنتجات، والاستفادة من المعرفة والتقنيات الحديثة، ومضاعفة جهود جميع زملاء الشركة. واليوم، على أعتاب العقد الثالث من نشاطها، بدأت شركة إكسير بويان حضورًا فاعلًا في الأسواق الدولية والإقليمية تماشيًا مع تحولات صناعة المنتجات الكيميائية وتقديرًا لاحتياجات العملاء الأعزاء، وستخطو خطوة كبيرة في هذا المجال.",
        "ونأمل أن نتمكن، بالتوكل على الله سبحانه وتعالى وبمرافقة وتفاني جميع الموظفين المجتهدين، من أداء دور فاعل في مجال الإنتاج في وطننا العزيز.",
        "محمود رضا نيک خلق"
      ]
    },
    "fa-af": {
      "title": "پیام رئیس و مدیرعامل – اکسیرپویان",
      "heading": "پیام رئیس شرکت",
      "paragraphs": [
        "به نام خداوند هستی",
        "در دنیای صنعتی امروز، شرکت‌هایی در میدان رقابت پیروز اند که نوآوری، کیفیت و انعطاف‌پذیری در برابر تحولات بازار را سرلوحه کار خود قرار دهند. حضور موفق شرکت دانش‌بنیان اکسیر پویان به عنوان برند پیشرو در صنایع کیمیاوی نتیجه لطف الهی و کوشش خستگی‌ناپذیر مدیران و کارمندان ما در طول دو دهه فعالیت است.",
        "اکنون در آستانه سومین دهه فعالیت، اکسیر پویان با ارتقای کیفیت تولیدات و گسترش روابط تجارتی با کشورهای همسایه از جمله افغانستان و آسیای مرکزی، گام‌های استواری در جهت تأمین نیازهای مشتریان عزیز برمی‌دارد.",
        "محمودرضا نیک خلق"
      ]
    },
    "tg": {
      "title": "Паёми директори генералӣ – Эксир Пӯён",
      "heading": "Паёми директори генералӣ",
      "paragraphs": [
        "Ба номи Офаридгори ҳастӣ",
        "Дар ҷаҳони муосири саноатӣ ширкатҳое муваффақ мешаванд, ки навоварӣ, сифат ва мутобиқшавӣ ба тағйироти бозорро асоси фаъолияти худ қарор медиҳанд. Шинохта шудани Эксир Пӯён ҳамчун рамзи пешрафт дар саноати кимиёи бахши хусусӣ натиҷаи заҳмати бистсолаи роҳбарон ва кормандони мост.",
        "Имрӯз дар остонаи даҳсолаи сеюми фаъолият Эксир Пӯён бо истифода аз технологияҳои нав ва густариши ҳузур дар бозорҳои байналмилалӣ ва Осиёи Марказӣ қадамҳои устувор мегузорад.",
        "Маҳмудризо Никхалқ"
      ]
    },
    "uz": {
      "title": "Bosh direktor murojaati – Exir Pouyan",
      "heading": "Bosh direktor murojaati",
      "paragraphs": [
        "Yaratganning nomi bilan",
        "Bugungi sanoat dunyosida raqobatda muvaffaqiyat qozonadigan kompaniyalar — bu ijodkorlik, innovatsiya va bozor oʻzgarishlariga moslashuvchanlikni ustuvor qoʻyadigan korxonalardir. Exir Pouyan kompaniyasining xususiy kimyo sanoatidagi yetakchi mavqei yigirma yillik fidokorona mehnat samarasidir.",
        "Faoliyatimizning uchinchi oʻn yilligi ostonasida Exir Pouyan mahsulot sifatini doimiy oshirish va Markaziy Osiyo hamda xalqaro bozorlardagi mijozlar ehtiyojlarini qondirish yoʻlida dadil qadamlar tashlamoqda.",
        "Mahmudrizo Nikxalq"
      ]
    }
  },
  "research-and-development": {
    "fa": {
      "title": "تحقیق و توسعه – اکسیرپویان",
      "heading": "تحقیق و توسعه",
      "paragraphs": [
        "شرکت اکسیر پویان به عنوان یک شرکت دانش‌بنیان پیشرو، تحقیق و توسعه (R&D) را نه تنها یک بخش، بلکه محور اصلی فعالیت‌ها و استراتژی رشد خود قرار داده‌ است. باور عمیق ما این است که دانش تخصصی و نوآوری مستمر، سرمایه‌های اصلی ما در خلق ارزش پایدار برای مشتریان، صنعت و جامعه محسوب می‌شوند.",
        "واحد تحقیق و توسعه ما، با بهره‌گیری از تیمی متشکل از نخبگان علمی و متخصصان برجسته به طور مداوم در تلاش است تا مرزهای دانش را در این رشته‌ها گسترش دهد."
      ]
    },
    "en": {
      "title": "Research and Development – Exir Pouyan",
      "heading": "Research and Development",
      "paragraphs": [
        "As a leading knowledge-based company, Exir Pouyan has placed research and development (R&D) not merely as a department but as the main axis of its activities and growth strategy. We deeply believe that specialized knowledge and continuous innovation are our main assets in creating sustainable value for customers, industry and society.",
        "Our R&D unit, using a team of scientific elites and outstanding specialists, continuously strives to expand the frontiers of knowledge in these fields."
      ]
    },
    "tr": {
      "title": "Araştırma ve Geliştirme – Exir Pouyan",
      "heading": "Araştırma ve Geliştirme",
      "paragraphs": [
        "Önde gelen bir bilgi tabanlı şirket olarak Exir Pouyan, araştırma ve geliştirmeyi (Ar-Ge) yalnızca bir birim değil, faaliyetlerinin ve büyüme stratejisinin ana ekseni olarak konumlandırmıştır. Uzman bilgi ve sürekli yeniliğin, müşteriler, sektör ve toplum için sürdürülebilir değer yaratmada temel varlıklarımız olduğuna derinden inanıyoruz.",
        "Ar-Ge birimimiz, bilimsel seçkinler ve önde gelen uzmanlardan oluşan bir ekiple bu alanlarda bilgi sınırlarını genişletmek için sürekli çaba göstermektedir.",
        "Şirket Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Исследования и разработки – Exir Pouyan",
      "heading": "Исследования и разработки",
      "paragraphs": [
        "Являясь ведущей компанией, основанной на знаниях, Exir Pouyan рассматривает исследования и разработки (НИОКР) не просто как подразделение, а как главную ось своей деятельности и стратегии роста. Мы глубоко убеждены, что специализированные знания и непрерывные инновации являются нашими главными активами в создании устойчивой ценности для клиентов, отрасли и общества.",
        "Наше подразделение НИОКР, используя команду научной элиты и выдающихся специалистов, постоянно стремится расширять границы знаний в этих областях."
      ]
    },
    "ar": {
      "title": "البحث والتطوير – إكسير بويان",
      "heading": "البحث والتطوير",
      "paragraphs": [
        "بصفتها شركة رائدة قائمة على المعرفة، جعلت شركة إكسير بويان البحث والتطوير (R&D) ليس مجرد قسم، بل المحور الرئيسي لأنشطتها واستراتيجية نموها. ونؤمن إيمانًا عميقًا بأن المعرفة المتخصصة والابتكار المستمر هما أصولنا الرئيسية في خلق قيمة مستدامة للعملاء والصناعة والمجتمع.",
        "يعمل قسم البحث والتطوير لدينا، بفريق من النخب العلمية والخبراء البارزين، على توسيع حدود المعرفة في هذه المجالات باستمرار."
      ]
    },
    "fa-af": {
      "title": "تحقیق و انکشاف (R&D) – اکسیرپویان",
      "heading": "تحقیق و انکشاف (R&D)",
      "paragraphs": [
        "شرکت اکسیر پویان به عنوان یک شرکت دانش‌بنیان پیشرو، بخش تحقیق و انکشاف (R&D) را محور اصلی رشد و ارتقای کیفیت تولیدات کیمیاوی خود قرار داده است.",
        "تیم تخصصی لابراتوار تحقیقاتی ما همواره در تلاش است تا فرمولاسیون‌های جدید، خلوص بالاتر و فرآیندهای تولیدی بهینه را برای پاسخگویی به نیازهای صنایع مختلف انکشاف دهد."
      ]
    },
    "tg": {
      "title": "Таҳқиқот ва рушд (R&D) – Эксир Пӯён",
      "heading": "Таҳқиқот ва рушд (R&D)",
      "paragraphs": [
        "Ҳамчун ширкати пешсафи илмбунёд, Эксир Пӯён бахши таҳқиқот ва рушдро (R&D) меҳвари асосии стратегияи рушди худ қарор додааст.",
        "Шӯъбаи таҳқиқоти мо бо ҷалби мутахассисони барҷастаи кимиё барои такмили технологияҳои истеҳсолӣ ва эҷоди арзиши устувор барои мизоҷон пайваста фаъолият мекунад."
      ]
    },
    "uz": {
      "title": "Ilmiy-tadqiqot boʻlimi (R&D) – Exir Pouyan",
      "heading": "Ilmiy-tadqiqot va rivojlantirish (R&D)",
      "paragraphs": [
        "Yetakchi ilmiy-innovatsion kompaniya sifatida Exir Pouyan ilmiy-tadqiqot va tajriba-konstruktorlik ishlarini (R&D) oʻz oʻsish strategiyasining markaziga qoʻygan.",
        "Malakali kimyogar mutaxassislardan iborat R&D jamoamiz mijozlar va sanoat tarmoqlari uchun barqaror qiymat yaratish maqsadida doimiy ravishda yangi texnologiyalar ustida ishlamoqda."
      ]
    }
  },
  "knowledge-based": {
    "fa": {
      "title": "دانش بنیان – اکسیرپویان",
      "heading": "دانش بنیان",
      "paragraphs": [
        "شرکت اکسیر پویان در سال ۱۳۹۶ از سوی معاونت علمی و فناوری ریاست جمهوری، در زمره شرکت‌های دانش‌بنیان قرار گرفت.",
        "این دستاورد، حاصل تکیه شرکت بر دانش تخصصی، توانمندی‌های فنی و تجربه صنعتی در حوزه تولید محصولات شیمیایی است. اکسیر پویان با رویکردی دانش‌محور، همواره در مسیر بهبود مستمر فرآیندهای تولید، ارتقای کیفیت محصولات و توسعه توانمندی‌های فنی گام برداشته است.",
        "ما بر این باوریم که تلفیق دانش، تجربه و نوآوری، نقش مهمی در توسعه محصولات، پاسخ‌گویی به نیازهای صنعت و افزایش توان رقابتی در بازارهای داخلی و بین‌المللی دارد.",
        "دریافت کاتالوگ شرکت",
        "محصولات اصلی اکسیر پویان",
        "اتیلن گلایکول ها",
        "اتیلن گلیکول ها به عنوان یک ماده ای شیمیایی که معمولا  به عنوان ضدیخ و مایع خنک کننده استفاده میشود یکی از محصولات اصلی شرکت اکسیرپویان می باشد.",
        "اتیلن گلیکول ها",
        "شرکت اکسیر پویان",
        "در این گروه 14 محصول تولید و به بازار عرضه می نماید.",
        "هیدروکربن ها",
        "هیدروکربن‌های سبک و سنگین صرفاً یک نام تجاری بوده که می‌تواند حاصل از بلندینگ، برش ­گیری و یا شیرین سازی باشد. بلندینگ عموماً از ترکیب مواد مشخص تا رسیدن به مشخصات مطلوب می‌باشد.",
        "هیدروکربن ها",
        "شرکت اکسیر پویان",
        "در این گروه 8 محصول تولید و به بازار عرضه می نماید.",
        "حلال های استری سنگین",
        "شرکت اکسیر پویان مفتخر به تولید و صادرات سالیانه بیش از 100،000 تن هیدروکربن های سبک و سنگین و بالابرنده اکتان سوخت به کشورهای همسایه و منطقه می باشد.",
        "حلال های استری سنگین",
        "شرکت اکسیر پویان",
        "در این گروه 14 محصول تولید و به بازار عرضه می نماید.",
        "حلال های استری سبک",
        "معمولا به عنوان حلال در صنایع مختلف استفاده می‌شوند.",
        "حلال‌های استری",
        "در گروه حلال‌های قطبی قرار می‌گیرند که مواد تشکیل‌دهنده‌ی آنها با جاذبه‌ی الکترواستاتیکی به یکدیگر جذب می‌شود.",
        "حلال های استری سبک",
        "شرکت اکسیر پویان",
        "در این گروه 14 محصول تولید و به بازار عرضه می نماید."
      ]
    },
    "en": {
      "title": "Knowledge-Based – Exir Pouyan",
      "heading": "Knowledge-Based",
      "paragraphs": [
        "Exir Pouyan was recognized as a knowledge-based company in 1396 (2017) by the Vice-Presidency for Science and Technology.",
        "This achievement is the result of the company’s reliance on specialized knowledge, technical capabilities and industrial experience in the production of chemical products. With a knowledge-driven approach, Exir Pouyan has always taken steps toward continuous improvement of production processes, product quality enhancement and development of technical capabilities.",
        "We believe that combining knowledge, experience and innovation plays an important role in product development, meeting industry needs and increasing competitiveness in domestic and international markets.",
        "Download Company Catalog",
        "Main products of Exir Pouyan",
        "Ethylene Glycols",
        "Ethylene glycols, a chemical commonly used as antifreeze and coolant, are among the main products of Exir Pouyan Company.",
        "Ethylene glycols",
        "Exir Pouyan Company",
        "produces and supplies 14 products in this group.",
        "Hydrocarbons",
        "Light and heavy hydrocarbons are merely trade names that may result from blending, cutting or sweetening. Blending generally involves combining specific materials to reach the desired specifications.",
        "Hydrocarbons",
        "Exir Pouyan Company",
        "produces and supplies 8 products in this group.",
        "Heavy ester solvents",
        "Exir Pouyan Company is proud to annually produce and export more than 100,000 tons of light and heavy hydrocarbons and fuel octane boosters to neighboring and regional countries.",
        "Heavy ester solvents",
        "Exir Pouyan Company",
        "produces and supplies 14 products in this group.",
        "Light ester solvents",
        "They are commonly used as solvents in various industries.",
        "Ester solvents",
        "belong to the group of polar solvents, whose constituents are attracted to each other by electrostatic forces.",
        "Light ester solvents",
        "Exir Pouyan Company",
        "produces and supplies 14 products in this group."
      ]
    },
    "tr": {
      "title": "Bilgi Tabanlı – Exir Pouyan",
      "heading": "Bilgi Tabanlı",
      "paragraphs": [
        "Exir Pouyan, 1396 (2017) yılında Cumhurbaşkanlığı Bilim ve Teknoloji Başkanlığı tarafından bilgi tabanlı şirket kapsamına alınmıştır.",
        "Bu başarı, şirketin kimyasal ürünlerin üretiminde uzman bilgiye, teknik kapasitelere ve sanayi deneyimine dayanmasının sonucudur. Exir Pouyan, bilgi odaklı yaklaşımıyla her zaman üretim süreçlerinin sürekli iyileştirilmesi, ürün kalitesinin yükseltilmesi ve teknik kapasitelerin geliştirilmesi yolunda adımlar atmıştır.",
        "Bilgi, deneyim ve yeniliğin birleşmesinin ürün geliştirmede, sektörün ihtiyaçlarına cevap vermede ve yerel ve uluslararası pazarlarda rekabet gücünü artırmada önemli bir rol oynadığına inanıyoruz.",
        "Şirket Kataloğunu İndirin",
        "Exir Pouyan'ın ana ürünleri",
        "Etilen Glikoller",
        "Genellikle antifriz ve soğutucu sıvı olarak kullanılan bir kimyasal olan etilen glikoller, Exir Pouyan Şirketi’nin ana ürünlerinden biridir.",
        "Etilen Glikoller",
        "Exir Pouyan Şirketi",
        "bu grupta 14 ürün üretmekte ve pazara sunmaktadır.",
        "Hidrokarbonlar",
        "Hafif ve ağır hidrokarbonlar yalnızca bir ticari addır; harmanlama, kesim veya tatlandırma yoluyla elde edilebilir. Harmanlama genellikle istenen spesifikasyonlara ulaşmak için belirli malzemelerin birleştirilmesidir.",
        "Hidrokarbonlar",
        "Exir Pouyan Şirketi",
        "bu grupta 8 ürün üretmekte ve pazara sunmaktadır.",
        "Ağır ester çözücüler",
        "Exir Pouyan Şirketi, yılda 100.000 tonun üzerinde hafif ve ağır hidrokarbon ile yakıt oktan artırıcısını komşu ve bölge ülkelerine üretip ihraç etmekten gurur duymaktadır.",
        "Ağır ester çözücüler",
        "Exir Pouyan Şirketi",
        "bu grupta 14 ürün üretmekte ve pazara sunmaktadır.",
        "Hafif ester çözücüler",
        "Genellikle çeşitli endüstrilerde çözücü olarak kullanılırlar.",
        "Ester çözücüler",
        "elektrostatik çekimle birbirine bağlanan bileşenlerden oluşan polar çözücüler grubunda yer alır.",
        "Hafif ester çözücüler",
        "Exir Pouyan Şirketi",
        "bu grupta 14 ürün üretmekte ve pazara sunmaktadır."
      ]
    },
    "ru": {
      "title": "Основана на знаниях – Exir Pouyan",
      "heading": "Основана на знаниях",
      "paragraphs": [
        "В 1396 году (2017) компания Exir Pouyan была признана компанией, основанной на знаниях, Управлением науки и технологий при Президенте.",
        "Это достижение является результатом опоры компании на специализированные знания, технические возможности и промышленный опыт в производстве химической продукции. Следуя подходу, основанному на знаниях, Exir Pouyan всегда делал шаги к непрерывному совершенствованию производственных процессов, повышению качества продукции и развитию технических возможностей.",
        "Мы верим, что сочетание знаний, опыта и инноваций играет важную роль в разработке продукции, удовлетворении потребностей отрасли и повышении конкурентоспособности на внутреннем и международном рынках.",
        "Скачать каталог компании",
        "Основная продукция Exir Pouyan",
        "Этиленгликоли",
        "Этиленгликоли — химическое вещество, обычно используемое в качестве антифриза и охлаждающей жидкости, — являются одним из основных продуктов компании Exir Pouyan.",
        "Этиленгликоли",
        "Компания Exir Pouyan",
        "производит и поставляет 14 продуктов этой группы.",
        "Углеводороды",
        "Лёгкие и тяжёлые углеводороды — это лишь торговое название; они могут быть получены смешением, фракционированием или очисткой. Смешение обычно представляет собой соединение определённых материалов для достижения требуемых характеристик.",
        "Углеводороды",
        "Компания Exir Pouyan",
        "производит и поставляет 8 продуктов этой группы.",
        "Тяжёлые сложноэфирные растворители",
        "Компания Exir Pouyan гордится тем, что ежегодно производит и экспортирует более 100 000 тонн легких и тяжелых углеводородов и октаноповышающих присадок в соседние страны и страны региона.",
        "Тяжёлые сложноэфирные растворители",
        "Компания Exir Pouyan",
        "производит и поставляет 14 продуктов этой группы.",
        "Лёгкие сложноэфирные растворители",
        "Обычно используются в качестве растворителей в различных отраслях промышленности.",
        "Сложноэфирные растворители",
        "относятся к группе полярных растворителей, компоненты которых притягиваются друг к другу электростатическими силами.",
        "Лёгкие сложноэфирные растворители",
        "Компания Exir Pouyan",
        "производит и поставляет 14 продуктов этой группы."
      ]
    },
    "ar": {
      "title": "قائمة على المعرفة – إكسير بويان",
      "heading": "قائمة على المعرفة",
      "paragraphs": [
        "صُنِّفت شركة إكسير بويان عام 1396 (2017) ضمن الشركات القائمة على المعرفة من قبل معاونية العلم والتكنولوجيا في رئاسة الجمهورية.",
        "هذا الإنجاز هو نتيجة اعتماد الشركة على المعرفة المتخصصة والقدرات التقنية والخبرة الصناعية في إنتاج المنتجات الكيميائية. وبنهج قائم على المعرفة، سارت إكسير بويان دائمًا في طريق التحسين المستمر لعمليات الإنتاج والارتقاء بجودة المنتجات وتطوير القدرات التقنية.",
        "نؤمن بأن الجمع بين المعرفة والخبرة والابتكار يؤدي دورًا مهمًا في تطوير المنتجات وتلبية احتياجات الصناعة وزيادة القدرة التنافسية في الأسواق المحلية والدولية.",
        "تحميل كتالوج الشركة",
        "منتجات إكسير بويان الرئيسية",
        "إيثيلين غليكول",
        "جليكولات الإيثيلين، كمادة كيميائية تُستخدم عادةً كمضاد للتجمد وسائل تبريد، هي من المنتجات الرئيسية لشركة إكسير بويان.",
        "جليكولات الإيثيلين",
        "شركة إكسير بويان",
        "تُنتج 14 منتجًا في هذه المجموعة وتطرحها في السوق.",
        "الهيدروكربونات",
        "الهيدروكربونات الخفيفة والثقيلة هي مجرد اسم تجاري، ويمكن أن تكون ناتجة عن الخلط أو التقطير أو التحلية. والخلط عمومًا هو مزج مواد محددة للوصول إلى المواصفات المطلوبة.",
        "الهيدروكربونات",
        "شركة إكسير بويان",
        "تُنتج 8 منتجات في هذه المجموعة وتطرحها في السوق.",
        "مذيبات إسترية ثقيلة",
        "تفتخر شركة إكسير بويان بإنتاج وتصدير أكثر من 100,000 طن سنويًا من الهيدروكربونات الخفيفة والثقيلة ورافعات أوكتان الوقود إلى الدول المجاورة ودول المنطقة.",
        "مذيبات إسترية ثقيلة",
        "شركة إكسير بويان",
        "تُنتج 14 منتجًا في هذه المجموعة وتطرحها في السوق.",
        "مذيبات إسترية خفيفة",
        "تُستخدم عادةً كمذيبات في مختلف الصناعات.",
        "المذيبات الإسترية",
        "تندرج ضمن مجموعة المذيبات القطبية التي تنجذب مكوناتها إلى بعضها بعضًا بواسطة الجذب الكهروستاتيكي.",
        "مذيبات إسترية خفيفة",
        "شركة إكسير بويان",
        "تُنتج 14 منتجًا في هذه المجموعة وتطرحها في السوق."
      ]
    },
    "fa-af": {
      "title": "شرکت دانش‌بنیان – اکسیرپویان",
      "heading": "شرکت دانش‌بنیان",
      "paragraphs": [
        "شرکت اکسیر پویان در سال ۱۳۹۶ از سوی معاونت علمی و فناوری ریاست جمهوری به حیث شرکت دانش‌بنیان رسمی شناخته شد.",
        "این دستاورد حاصل اتکا به دانش تخنیکی، ثبت اختراعات صنعتی و سال‌ها تجربه در تولید حلال‌های استری و تصفیه هایدروکربن‌ها است.",
        "ترکیب دانش، تجربه و نوآوری به ما کمک می‌کند تا اموال کیمیاوی با کیفیت استندرد بین‌المللی را با قیمت رقابتی به مشتریان افغانستان و منطقه عرضه کنیم."
      ]
    },
    "tg": {
      "title": "Ширкати илмбунёд – Эксир Пӯён",
      "heading": "Ширкати илмбунёд",
      "paragraphs": [
        "Ширкати Эксир Пӯён соли 2017 расман ба феҳристи ширкатҳои илмбунёд (Knowledge-Based) шомил гардид.",
        "Ин дастовард натиҷаи такя ба донишҳои махсуси кимиёвӣ, ихтирооти бақайдгирифташуда ва таҷрибаи тӯлонии истеҳсолӣ мебошад.",
        "Мо боварӣ дорем, ки пайванди илм, таҷриба ва навоварӣ рақобатпазирии маҳсулоти моро дар бозорҳои дохилӣ ва байналмилалӣ таъмин мекунад."
      ]
    },
    "uz": {
      "title": "Ilmiy-innovatsion kompaniya – Exir Pouyan",
      "heading": "Ilmiy-innovatsion kompaniya",
      "paragraphs": [
        "Exir Pouyan 2017-yilda Fan va texnologiyalar boshqarmasi tomonidan rasman ilmiy-innovatsion (Knowledge-Based) kompaniya maqomini olgan.",
        "Ushbu yutuq kompaniyaning maxsus texnik bilimlar, sanoat patentlari va kimyoviy mahsulotlar ishlab chiqarishdagi koʻp yillik tajribasiga tayanganining natijasidir.",
        "Bilim, tajriba va innovatsiyalarning uygʻunligi mahsulot sifatini doimiy yaxshilash va xalqaro bozorlarda raqobatbardoshlikni oshirishda hal qiluvchi ahamiyatga ega."
      ]
    }
  },
  "contact-arak": {
    "fa": {
      "title": "دفتر مرکزی 1 (اراک) – اکسیرپویان",
      "heading": "دفتر مرکزی 1 (اراک)",
      "paragraphs": [
        "اطلاعات تماس",
        "آدرس دفتر مرکزی اراک:",
        "میدان دارایی، خیابان شهید هاشمی نژاد، رو به‌روی",
        "ساختمان",
        "فرمانداری، رو به‌روی کوچه تبارک، جنب معاونت فرهنگی امورجوانان، ساختمان رزیدنس، پلاک 28",
        "کد پستی:",
        "3813765675",
        "تلفن دفتر اراک:",
        "33809 (086)",
        "ایمیل:",
        "info@exirpooyan.ir",
        "ایمیل دفتر مرکزی:",
        "Central_OFFICE@exirpouyan.com",
        "ایمیل بازرگانی داخلی:",
        "D.COMMERCE@exirpouyan.com",
        "ایمیل بازرگانی خارجی:",
        "F.COMMERCE@exirpouyan.com",
        "ایمیل واحد اداری:",
        "info@exirpouyan.com"
      ]
    },
    "en": {
      "title": "Head Office 1 (Arak) – Exir Pouyan",
      "heading": "Head Office 1 (Arak)",
      "paragraphs": [
        "Contact Information",
        "Arak Head Office Address:",
        "Daryayi Square, Shahid Hasheminejad Street, opposite",
        "Building",
        "the Governorate, opposite Tabarak Alley, next to the Cultural and Youth Affairs Deputyship, Residence Building, No. 28",
        "Postal Code:",
        "3813765675",
        "Arak Office Phone:",
        "33809 (086)",
        "Email:",
        "info@exirpooyan.ir",
        "Head Office Email:",
        "Central_OFFICE@exirpouyan.com",
        "Domestic Sales Email:",
        "D.COMMERCE@exirpouyan.com",
        "Foreign Sales Email:",
        "F.COMMERCE@exirpouyan.com",
        "Administrative Unit Email:",
        "info@exirpouyan.com"
      ]
    },
    "tr": {
      "title": "Merkez Ofis 1 (Arak) – Exir Pouyan",
      "heading": "Merkez Ofis 1 (Arak)",
      "paragraphs": [
        "İletişim Bilgileri",
        "Arak Merkez Ofis Adresi:",
        "Daryayi Meydanı, Şehit Haşeminejad Caddesi, karşısında",
        "Bina",
        "Valilik, Tabarak Sokağı karşısı, Kültür ve Gençlik İşleri Yardımcılığı yanı, Residence Binası, No. 28",
        "Posta Kodu:",
        "3813765675",
        "Arak Ofisi Telefonu:",
        "33809 (086)",
        "E-posta:",
        "info@exirpooyan.ir",
        "Merkez Ofis E-postası:",
        "Central_OFFICE@exirpouyan.com",
        "Yurt İçi Satış E-postası:",
        "D.COMMERCE@exirpouyan.com",
        "Yurt Dışı Satış E-postası:",
        "F.COMMERCE@exirpouyan.com",
        "İdari Birim E-postası:",
        "info@exirpouyan.com",
        "Ürün Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Головной офис 1 (Арак) – Exir Pouyan",
      "heading": "Головной офис 1 (Арак)",
      "paragraphs": [
        "Контактная информация",
        "Адрес головного офиса в Араке:",
        "Площадь Дарьяи, улица Шахида Хашеминежада, напротив",
        "Здание",
        "губернаторство, напротив переулка Табарак, рядом с управлением по делам культуры и молодёжи, здание Residence, № 28",
        "Почтовый индекс:",
        "3813765675",
        "Телефон офиса в Араке:",
        "33809 (086)",
        "Эл. почта:",
        "info@exirpooyan.ir",
        "Эл. почта головного офиса:",
        "Central_OFFICE@exirpouyan.com",
        "Эл. почта внутренних продаж:",
        "D.COMMERCE@exirpouyan.com",
        "Эл. почта внешних продаж:",
        "F.COMMERCE@exirpouyan.com",
        "Эл. почта административного отдела:",
        "info@exirpouyan.com"
      ]
    },
    "ar": {
      "title": "المكتب الرئيسي 1 (أراك) – إكسير بويان",
      "heading": "المكتب الرئيسي 1 (أراك)",
      "paragraphs": [
        "معلومات الاتصال",
        "عنوان المكتب الرئيسي في أراك:",
        "ميدان داريائي، شارع الشهيد هاشمي‌نژاد، مقابل",
        "المبنى",
        "محافظة، مقابل زقاق تبارك، بجانب معاونية الشؤون الثقافية والشبابية، مبنى ريزيدنس، رقم 28",
        "الرمز البريدي:",
        "3813765675",
        "هاتف مكتب أراك:",
        "33809 (086)",
        "البريد الإلكتروني:",
        "info@exirpooyan.ir",
        "البريد الإلكتروني للمكتب الرئيسي:",
        "Central_OFFICE@exirpouyan.com",
        "البريد الإلكتروني للمبيعات المحلية:",
        "D.COMMERCE@exirpouyan.com",
        "البريد الإلكتروني للمبيعات الخارجية:",
        "F.COMMERCE@exirpouyan.com",
        "البريد الإلكتروني للوحدة الإدارية:",
        "info@exirpouyan.com"
      ]
    },
    "fa-af": {
      "title": "دفتر مرکزی ۱ (اراک) – اکسیرپویان",
      "heading": "دفتر مرکزی ۱ (اراک)",
      "paragraphs": [
        "معلومات تماس دفتر مرکزی اراک: میدان دارایی، سرک شهید هاشمی‌نژاد، روبروی ساختمان ولایت، ساختمان رزیدنس، پلاک ۲۸",
        "کود پستی: 3813765675",
        "تیلفون: 33809 (086) (۲۰ خط)",
        "ایمیل تجارت خارجی: F.COMMERCE@exirpouyan.com"
      ]
    },
    "tg": {
      "title": "Дафтари марказӣ 1 (Арок) – Эксир Пӯён",
      "heading": "Дафтари марказӣ 1 (Арок)",
      "paragraphs": [
        "Суроғаи дафтари марказии Арок: Майдони Дороӣ, кӯчаи Шаҳид Ҳошиминажод, бинои Residence, № 28, Арок, Эрон",
        "Индекси почта: 3813765675",
        "Телефон: +98 (86) 33809",
        "Почтаи тиҷорати хориҷӣ: F.COMMERCE@exirpouyan.com"
      ]
    },
    "uz": {
      "title": "Bosh ofis 1 (Arak) – Exir Pouyan",
      "heading": "Bosh ofis 1 (Arak)",
      "paragraphs": [
        "Arak bosh ofisi manzili: Daryayi maydoni, Shahid Hasheminejad koʻchasi, Residence binosi, 28-uy, Arak, Eron",
        "Pochta indeksi: 3813765675",
        "Telefon: +98 (86) 33809",
        "Tashqi savdo elektron pochtasi: F.COMMERCE@exirpouyan.com"
      ]
    }
  },
  "contact-tehran": {
    "fa": {
      "title": "دفتر مرکزی 2 (تهران) – اکسیرپویان",
      "heading": "دفتر مرکزی 2 (تهران)",
      "paragraphs": [
        "اطلاعات تماس",
        "‌ ‌",
        "آدرس دفتر مرکزی:",
        "تهران – خیابان شهید بهشتی – پلاک 202",
        "کد پستی:",
        "1577836331",
        "تلفن دفتر تهران:",
        "58754 (021)",
        "ایمیل:",
        "info@exirpooyan.ir",
        "ایمیل دفتر مرکزی:",
        "Central_OFFICE@exirpouyan.com",
        "ایمیل بازرگانی داخلی:",
        "D.COMMERCE@exirpouyan.com",
        "ایمیل بازرگانی خارجی:",
        "F.COMMERCE@exirpouyan.com",
        "ایمیل واحد اداری:",
        "info@exirpouyan.com"
      ]
    },
    "en": {
      "title": "Head Office 2 (Tehran) – Exir Pouyan",
      "heading": "Head Office 2 (Tehran)",
      "paragraphs": [
        "Contact Information",
        "‌ ‌",
        "Head Office Address:",
        "Tehran – Shahid Beheshti St. – No. 202",
        "Postal Code:",
        "1577836331",
        "Tehran Office Phone:",
        "58754 (021)",
        "Email:",
        "info@exirpooyan.ir",
        "Head Office Email:",
        "Central_OFFICE@exirpouyan.com",
        "Domestic Sales Email:",
        "D.COMMERCE@exirpouyan.com",
        "Foreign Sales Email:",
        "F.COMMERCE@exirpouyan.com",
        "Administrative Unit Email:",
        "info@exirpouyan.com"
      ]
    },
    "tr": {
      "title": "Merkez Ofis 2 (Tahran) – Exir Pouyan",
      "heading": "Merkez Ofis 2 (Tahran)",
      "paragraphs": [
        "İletişim Bilgileri",
        "‌ ‌",
        "Merkez Ofis Adresi:",
        "Tahran – Şehit Behişti Cad. – No: 202",
        "Posta Kodu:",
        "1577836331",
        "Tahran Ofisi Telefonu:",
        "58754 (021)",
        "E-posta:",
        "info@exirpooyan.ir",
        "Merkez Ofis E-postası:",
        "Central_OFFICE@exirpouyan.com",
        "Yurt İçi Satış E-postası:",
        "D.COMMERCE@exirpouyan.com",
        "Yurt Dışı Satış E-postası:",
        "F.COMMERCE@exirpouyan.com",
        "İdari Birim E-postası:",
        "info@exirpouyan.com",
        "Ürün Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Головной офис 2 (Тегеран) – Exir Pouyan",
      "heading": "Головной офис 2 (Тегеран)",
      "paragraphs": [
        "Контактная информация",
        "‌ ‌",
        "Адрес головного офиса:",
        "Тегеран – ул. Шахид Бехешти – дом 202",
        "Почтовый индекс:",
        "1577836331",
        "Телефон тегеранского офиса:",
        "58754 (021)",
        "Эл. почта:",
        "info@exirpooyan.ir",
        "Эл. почта головного офиса:",
        "Central_OFFICE@exirpouyan.com",
        "Эл. почта внутренних продаж:",
        "D.COMMERCE@exirpouyan.com",
        "Эл. почта внешних продаж:",
        "F.COMMERCE@exirpouyan.com",
        "Эл. почта административного отдела:",
        "info@exirpouyan.com"
      ]
    },
    "ar": {
      "title": "المكتب الرئيسي 2 (طهران) – إكسير بويان",
      "heading": "المكتب الرئيسي 2 (طهران)",
      "paragraphs": [
        "معلومات الاتصال",
        "‌ ‌",
        "عنوان المكتب الرئيسي:",
        "طهران – شارع الشهيد بهشتي – رقم 202",
        "الرمز البريدي:",
        "1577836331",
        "هاتف مكتب طهران:",
        "58754 (021)",
        "البريد الإلكتروني:",
        "info@exirpooyan.ir",
        "البريد الإلكتروني للمكتب الرئيسي:",
        "Central_OFFICE@exirpouyan.com",
        "البريد الإلكتروني للمبيعات المحلية:",
        "D.COMMERCE@exirpouyan.com",
        "البريد الإلكتروني للمبيعات الخارجية:",
        "F.COMMERCE@exirpouyan.com",
        "البريد الإلكتروني للوحدة الإدارية:",
        "info@exirpouyan.com"
      ]
    },
    "fa-af": {
      "title": "دفتر مرکزی ۲ (تهران) – اکسیرپویان",
      "heading": "دفتر مرکزی ۲ (تهران)",
      "paragraphs": [
        "آدرس دفتر مرکزی تهران: تهران، خیابان شهید بهشتی، نمبر ۲۰۲",
        "کود پستی: 1577836331",
        "تیلفون: 58754 (021)",
        "ایمیل تجارت خارجی: F.COMMERCE@exirpouyan.com"
      ]
    },
    "tg": {
      "title": "Дафтари марказӣ 2 (Теҳрон) – Эксир Пӯён",
      "heading": "Дафтари марказӣ 2 (Теҳрон)",
      "paragraphs": [
        "Суроға: Теҳрон, кӯчаи Шаҳид Беҳиштӣ, бинои 202, Эрон",
        "Индекси почта: 1577836331",
        "Телефон: +98 (21) 58754",
        "Почтаи тиҷорати хориҷӣ: F.COMMERCE@exirpouyan.com"
      ]
    },
    "uz": {
      "title": "Bosh ofis 2 (Tehron) – Exir Pouyan",
      "heading": "Bosh ofis 2 (Tehron)",
      "paragraphs": [
        "Manzil: Tehron shahri, Shahid Beheshti koʻchasi, 202-uy, Eron",
        "Pochta indeksi: 1577836331",
        "Telefon: +98 (21) 58754",
        "Tashqi savdo elektron pochtasi: F.COMMERCE@exirpouyan.com"
      ]
    }
  },
  "contact-factory": {
    "fa": {
      "title": "کارخانه – اکسیرپویان",
      "heading": "کارخانه",
      "paragraphs": [
        "اطلاعات تماس",
        "آدرس کارخانه:",
        "کیلومتر17جاده فراهان، شهرک صنعتی شماره 2، خیابان ارغوان 3",
        "کد پستی:",
        "3833151743",
        "تلفن:",
        "33573306 (086) ده خط",
        "ایمیل:",
        "info@exirpooyan.ir",
        "ایمیل دفتر مرکزی:",
        "Central_OFFICE@exirpouyan.com",
        "ایمیل بازرگانی داخلی:",
        "D.COMMERCE@exirpouyan.com",
        "ایمیل بازرگانی خارجی:",
        "F.COMMERCE@exirpouyan.com",
        "ایمیل واحد اداری:",
        "info@exirpouyan.com"
      ]
    },
    "en": {
      "title": "Factory – Exir Pouyan",
      "heading": "Factory",
      "paragraphs": [
        "Contact Information",
        "Factory Address:",
        "Km 17, Farahan Road, Industrial Zone No. 2, Arghavan St. 3",
        "Postal Code:",
        "3833151743",
        "Phone:",
        "(086) 33573306 – 10 lines",
        "Email:",
        "info@exirpooyan.ir",
        "Head Office Email:",
        "Central_OFFICE@exirpouyan.com",
        "Domestic Sales Email:",
        "D.COMMERCE@exirpouyan.com",
        "Foreign Sales Email:",
        "F.COMMERCE@exirpouyan.com",
        "Administrative Unit Email:",
        "info@exirpouyan.com"
      ]
    },
    "tr": {
      "title": "Fabrika – Exir Pouyan",
      "heading": "Fabrika",
      "paragraphs": [
        "İletişim Bilgileri",
        "Fabrika Adresi:",
        "17. km, Ferahan Yolu, 2. Sanayi Bölgesi, Arguvan 3. Sokak",
        "Posta Kodu:",
        "3833151743",
        "Telefon:",
        "(086) 33573306 – 10 hat",
        "E-posta:",
        "info@exirpooyan.ir",
        "Merkez Ofis E-postası:",
        "Central_OFFICE@exirpouyan.com",
        "Yurt İçi Satış E-postası:",
        "D.COMMERCE@exirpouyan.com",
        "Yurt Dışı Satış E-postası:",
        "F.COMMERCE@exirpouyan.com",
        "İdari Birim E-postası:",
        "info@exirpouyan.com",
        "Ürün Kataloğunu İndirin"
      ]
    },
    "ru": {
      "title": "Завод – Exir Pouyan",
      "heading": "Завод",
      "paragraphs": [
        "Контактная информация",
        "Адрес завода:",
        "17-й км Фараханской дороги, промышленная зона № 2, ул. Аргаван, 3",
        "Почтовый индекс:",
        "3833151743",
        "Телефон:",
        "(086) 33573306 – 10 линий",
        "Эл. почта:",
        "info@exirpooyan.ir",
        "Эл. почта головного офиса:",
        "Central_OFFICE@exirpouyan.com",
        "Эл. почта внутренних продаж:",
        "D.COMMERCE@exirpouyan.com",
        "Эл. почта внешних продаж:",
        "F.COMMERCE@exirpouyan.com",
        "Эл. почта административного отдела:",
        "info@exirpouyan.com"
      ]
    },
    "ar": {
      "title": "المصنع – إكسير بويان",
      "heading": "المصنع",
      "paragraphs": [
        "معلومات الاتصال",
        "عنوان المصنع:",
        "الكيلومتر 17 من طريق فراهان، المدينة الصناعية رقم 2، شارع أرغوان 3",
        "الرمز البريدي:",
        "3833151743",
        "الهاتف:",
        "(086) 33573306 – 10 خطوط",
        "البريد الإلكتروني:",
        "info@exirpooyan.ir",
        "البريد الإلكتروني للمكتب الرئيسي:",
        "Central_OFFICE@exirpouyan.com",
        "البريد الإلكتروني للمبيعات المحلية:",
        "D.COMMERCE@exirpouyan.com",
        "البريد الإلكتروني للمبيعات الخارجية:",
        "F.COMMERCE@exirpouyan.com",
        "البريد الإلكتروني للوحدة الإدارية:",
        "info@exirpouyan.com"
      ]
    },
    "fa-af": {
      "title": "فابریکه و مجتمع تولیدی – اکسیرپویان",
      "heading": "فابریکه و مجتمع تولیدی",
      "paragraphs": [
        "آدرس فابریکه: کیلومتر ۱۷ سرک فراهان، شهرک صنعتی نمبر ۲ اراک، سرک ارغوان ۳",
        "کود پستی: 3833151743",
        "تیلفون: 33573306 (086) (۱۰ خط)",
        "ایمیل: info@exirpouyan.com"
      ]
    },
    "tg": {
      "title": "Завод ва маҷмааи истеҳсолӣ – Эксир Пӯён",
      "heading": "Завод ва маҷмааи истеҳсолӣ",
      "paragraphs": [
        "Суроғаи завод: Километри 17 роҳи Фараҳон, минтақаи саноатии №2, кӯчаи Арғавон 3, Арок, Эрон",
        "Индекси почта: 3833151743",
        "Телефон: +98 (86) 33573306",
        "Почтаи электронӣ: info@exirpouyan.com"
      ]
    },
    "uz": {
      "title": "Zavod va ishlab chiqarish majmuasi – Exir Pouyan",
      "heading": "Zavod va ishlab chiqarish majmuasi",
      "paragraphs": [
        "Zavod manzili: Farahon yoʻli 17-km, 2-sonli sanoat zonasi, Argʻuvon 3-koʻchasi, Arak, Eron",
        "Pochta indeksi: 3833151743",
        "Telefon: +98 (86) 33573306",
        "Elektron pochta: info@exirpouyan.com"
      ]
    }
  }
};

'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Language, COMMON_TEXTS, PRODUCTS_DATA } from '@/lib/content';
import { validateOrderPayload } from '@/lib/order-service';
import TurnstileWidget, { getConfiguredTurnstileSiteKey } from '@/components/TurnstileWidget';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface OnlineOrderFormProps {
  lang: Language;
  defaultProduct?: string;
}

const RATE_LIMIT_STORAGE_KEY = 'exir_order_submit_timestamps';
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const FORM_LOCALIZED: Record<
  Language,
  {
    requiredError: string;
    invalidEmailError: string;
    rateLimitError: string;
    captchaError: string;
    connectionError: string;
    namePlaceholder: string;
    companyPlaceholder: string;
    quantityPlaceholder: string;
    messagePlaceholder: string;
    bulkOption: string;
    ibcOption: string;
    drumOption: string;
    submittingLabel: string;
  }
> = {
  fa: {
    requiredError: 'لطفاً نام (حداقل ۲ حرف) و شماره تماس معتبر خود را وارد نمایید.',
    invalidEmailError: 'لطفاً نشانی ایمیل معتبر وارد نمایید.',
    rateLimitError: 'تعداد درخواست‌های ارسالی بیش از حد مجاز است. لطفاً پس از ۱۰ دقیقه مجدداً تلاش کنید.',
    captchaError: 'لطفاً تأییدیه امنیتی (کپچا) را تکمیل نمایید.',
    connectionError: 'خطا در برقراری ارتباط، لطفاً با شماره دفتر مرکزی تماس حاصل فرمایید.',
    namePlaceholder: 'مثال: مهندس حسینی',
    companyPlaceholder: 'نام شرکت یا بازرگانی',
    quantityPlaceholder: 'مثال: ۲۵ تن / ۲ تانکر',
    messagePlaceholder: 'مشخصات فنی درخواستی، مقصد تحویل، شرایط پرداخت و سایر نیازمندی‌ها...',
    bulkOption: 'فله (تانکر / کشتی)',
    ibcOption: 'مخزن IBC (۱۰۰۰ لیتری)',
    drumOption: 'بشکه فلزی (Drum)',
    submittingLabel: 'در حال ارسال...',
  },
  'fa-af': {
    requiredError: 'لطفاً اسم (حداقل ۲ حرف) و شماره تلفون معتبر خویش را درج نمایید.',
    invalidEmailError: 'لطفاً آدرس ایمیل درست را وارد نمایید.',
    rateLimitError: 'تعداد درخواست‌های ارسالی از حد مجاز بیشتر شده است. لطفاً پس از ۱۰ دقیقه دوباره کوشش نمایید.',
    captchaError: 'لطفاً تأییدیه امنیتی (کپچا) را تکمیل نمایید.',
    connectionError: 'خطا در برقراری ارتباط، لطفاً با دفتر تجارت خارجی تماس بگیرید.',
    namePlaceholder: 'مثال: حاجی عبدالله احمدی',
    companyPlaceholder: 'نام شرکت یا تجارتخانه',
    quantityPlaceholder: 'مثال: ۲۵ تُن / ۲ تانکر برای هرات',
    messagePlaceholder: 'مشخصات تخنیکی اموال، مقصد تحویل (اسلام‌قلعه/تورغندی/کابل) و شرایط تجارتی...',
    bulkOption: 'فله (تانکر)',
    ibcOption: 'تانکر کوچک IBC (۱۰۰۰ لیتر)',
    drumOption: 'بشکه فلزی (۲۰۰ لیتر)',
    submittingLabel: 'در حال ارسال...',
  },
  tg: {
    requiredError: 'Лутфан ному насаб (ҳадди ақал 2 ҳарф) ва рақами телефони дурустро ворид кунед.',
    invalidEmailError: 'Лутфан суроғаи почтаи электронии дурустро ворид намоед.',
    rateLimitError: 'Шумораи дархостҳо аз меъёр гузашт. Лутфан пас аз 10 дақиқа дубора кӯшиш кунед.',
    captchaError: 'Лутфан санҷиши амниятиро (капча) анҷом диҳед.',
    connectionError: 'Хатои пайвастшавӣ, лутфан мустақиман ба шӯъбаи тиҷоратии мо занг занед.',
    namePlaceholder: 'Масалан: Рустам Сафаров',
    companyPlaceholder: 'Номи ширкат ё корхона',
    quantityPlaceholder: 'Масалан: 25 тонна / 2 автосистерна',
    messagePlaceholder: 'Талаботи техникӣ, нуқтаи таҳвил (Душанбе / Хуҷанд), шартҳои пардохт...',
    bulkOption: 'Рехта (Автосистерна / Вагон)',
    ibcOption: 'Зарфи IBC (1000 л)',
    drumOption: 'Бочкаи оҳанӣ (200 л)',
    submittingLabel: 'Дар ҳоли ирсол...',
  },
  uz: {
    requiredError: 'Iltimos, toʻliq ismingiz (kamida 2 belgi) va amaldagi telefon raqamingizni kiriting.',
    invalidEmailError: 'Iltimos, toʻgʻri elektron pochta manzilini kiriting.',
    rateLimitError: 'Soʻrovlar soni limitdan oshdi. Iltimos, 10 daqiqadan soʻng qayta urinib koʻring.',
    captchaError: 'Iltimos, xavfsizlik tekshiruvini (Captcha) yakunlang.',
    connectionError: 'Ulanish xatosi, iltimos tijorat boʻlimimiz bilan bevosita bogʻlaning.',
    namePlaceholder: 'Masalan: Jasur Karimov',
    companyPlaceholder: 'Kompaniya yoki firma nomi',
    quantityPlaceholder: 'Masalan: 25 tonna / 2 avtosisterna',
    messagePlaceholder: 'Texnik talablar, yetkazib berish manzili (Toshkent / Samarqand), toʻlov shartlari...',
    bulkOption: 'Quyma (Avtosisterna / Vagon)',
    ibcOption: 'IBC konteyner (1000 L)',
    drumOption: 'Poʻlat bochka (200 L)',
    submittingLabel: 'Yuborilmoqda...',
  },
  en: {
    requiredError: 'Please provide your full name (min 2 chars) and a valid phone number.',
    invalidEmailError: 'Please provide a valid email address.',
    rateLimitError: 'Too many submissions. Please wait 10 minutes before trying again.',
    captchaError: 'Please complete the security captcha check.',
    connectionError: 'Connection error, please reach out directly to our commercial office.',
    namePlaceholder: 'e.g. John Doe',
    companyPlaceholder: 'Company or Business Name',
    quantityPlaceholder: 'e.g. 25 Metric Tons / 2 ISO Tanks',
    messagePlaceholder: 'Technical requirements, delivery destination, payment terms, or questions...',
    bulkOption: 'Bulk (Tanker / Vessel)',
    ibcOption: 'IBC Tote (1000L)',
    drumOption: 'Steel Drum (200L)',
    submittingLabel: 'Submitting...',
  },
  tr: {
    requiredError: 'Lütfen adınızı ve geçerli telefon numaranızı giriniz.',
    invalidEmailError: 'Lütfen geçerli bir e-posta adresi giriniz.',
    rateLimitError: 'Çok fazla gönderim yapıldı. Lütfen 10 dakika sonra tekrar deneyiniz.',
    captchaError: 'Lütfen güvenlik doğrulamasını (Captcha) tamamlayınız.',
    connectionError: 'Bağlantı hatası, lütfen ticari ofisimizle doğrudan iletişime geçiniz.',
    namePlaceholder: 'Örn: Ahmet Yılmaz',
    companyPlaceholder: 'Şirket veya Firma Adı',
    quantityPlaceholder: 'Örn: 25 Ton / 2 Tanker',
    messagePlaceholder: 'Teknik talepler, teslimat noktası, ödeme koşulları veya sorularınız...',
    bulkOption: 'Dökme (Tanker / Gemi)',
    ibcOption: 'IBC Tank (1000L)',
    drumOption: 'Çelik Varil (200L)',
    submittingLabel: 'Gönderiliyor...',
  },
  ru: {
    requiredError: 'Пожалуйста, укажите ваше ФИО и корректный номер телефона.',
    invalidEmailError: 'Пожалуйста, укажите корректный адрес электронной почты.',
    rateLimitError: 'Превышен лимит запросов. Пожалуйста, повторите попытку через 10 минут.',
    captchaError: 'Пожалуйста, пройдите проверку безопасности (капчу).',
    connectionError: 'Ошибка соединения, пожалуйста, свяжитесь напрямую с коммерческим отделом.',
    namePlaceholder: 'Например: Иван Иванов',
    companyPlaceholder: 'Название компании',
    quantityPlaceholder: 'Например: 25 тонн / 2 автоцистерны',
    messagePlaceholder: 'Технические требования, пункт назначения, условия оплаты...',
    bulkOption: 'Наливом (Автоцистерна / Танкер)',
    ibcOption: 'Еврокуб IBC (1000 л)',
    drumOption: 'Металлическая бочка (200 л)',
    submittingLabel: 'Отправка...',
  },
  ar: {
    requiredError: 'يرجى إدخال الاسم الكامل ورقم هاتف صحيح.',
    invalidEmailError: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
    rateLimitError: 'تم تجاوز الحد المسموح للطلبات. يرجى المحاولة مرة أخرى بعد 10 دقائق.',
    captchaError: 'يرجى إكمال التحقق الأمني (الكابتشا).',
    connectionError: 'خطأ في الاتصال، يرجى التواصل مباشرة مع المكتب التجاري.',
    namePlaceholder: 'مثال: أحمد علي',
    companyPlaceholder: 'اسم الشركة أو المؤسسة',
    quantityPlaceholder: 'مثال: 25 طن / 2 صهريج',
    messagePlaceholder: 'المواصفات الفنية المطلوبة، وجهة التسليم، شروط الدفع وأي استفسارات أخرى...',
    bulkOption: 'فله (صهريج / ناقلة بحرية)',
    ibcOption: 'حاوية IBC (1000 لتر)',
    drumOption: 'برميل معدني (200 لتر)',
    submittingLabel: 'جاري الإرسال...',
  },
};

function getClientProvider(): 'static' | 'cloudflare' | 'supabase' {
  const raw = (process.env.NEXT_PUBLIC_BACKEND_PROVIDER || 'static').trim().toLowerCase();
  if (raw === 'cloudflare' || raw === 'supabase') return raw;
  return 'static';
}

export default function OnlineOrderForm({ lang, defaultProduct }: OnlineOrderFormProps) {
  const texts = COMMON_TEXTS[lang] || COMMON_TEXTS.fa;
  const f = FORM_LOCALIZED[lang] || FORM_LOCALIZED.fa;

  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    product: defaultProduct || PRODUCTS_DATA[0].translations[lang]?.title || '',
    packageType: 'Bulk',
    quantity: '',
    message: '',
  });

  // Hidden honeypot field state
  const [companyFax, setCompanyFax] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // In-memory rate limit fallback in case sessionStorage is unavailable
  const memoryTimestampsRef = useRef<number[]>([]);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  const checkAndRecordClientRateLimit = (): boolean => {
    const now = Date.now();
    const cutoff = now - RATE_LIMIT_WINDOW_MS;
    let recent: number[] = memoryTimestampsRef.current.filter((ts) => ts > cutoff);

    try {
      const saved = window.sessionStorage.getItem(RATE_LIMIT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          recent = parsed.filter((ts): ts is number => typeof ts === 'number' && ts > cutoff);
        }
      }
    } catch {
      // Ignore storage access restrictions
    }

    if (recent.length >= RATE_LIMIT_MAX) {
      return false;
    }

    const updated = [...recent, now];
    memoryTimestampsRef.current = updated;
    try {
      window.sessionStorage.setItem(RATE_LIMIT_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write restrictions
    }
    return true;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetFormFields = () => {
    setFormData({
      fullName: '',
      company: '',
      email: '',
      phone: '',
      product: defaultProduct || PRODUCTS_DATA[0].translations[lang]?.title || '',
      packageType: 'Bulk',
      quantity: '',
      message: '',
    });
    setCompanyFax('');
    setTurnstileToken('');
    setTurnstileResetKey((prev) => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Silent honeypot drop for bots
    if (companyFax.trim().length > 0) {
      setStatus('submitting');
      await new Promise((resolve) => setTimeout(resolve, 450));
      setStatus('success');
      resetFormFields();
      return;
    }

    // Validate & sanitize input (strips HTML/control chars and enforces max lengths)
    const validation = validateOrderPayload({
      ...formData,
      lang,
      company_fax: companyFax,
    });

    if (!validation.valid || !validation.data) {
      setStatus('error');
      setErrorMessage(
        validation.error === 'invalid_email' ? f.invalidEmailError : f.requiredError
      );
      return;
    }

    // Enforce client session rate limit (3 submissions per 10 minutes)
    if (!checkAndRecordClientRateLimit()) {
      setStatus('error');
      setErrorMessage(f.rateLimitError);
      return;
    }

    const provider = getClientProvider();
    const turnstileSiteKey = getConfiguredTurnstileSiteKey();

    if (provider !== 'static' && turnstileSiteKey && !turnstileToken) {
      setStatus('error');
      setErrorMessage(f.captchaError);
      return;
    }

    setStatus('submitting');

    try {
      const explicitEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

      if (provider === 'static' && !explicitEndpoint) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        console.log('[ExirPouyan Static Order]', validation.data);
      } else {
        const targetUrl = explicitEndpoint || '/api/orders';
        const res = await fetch(targetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...validation.data,
            company_fax: companyFax,
            turnstileToken: turnstileToken || undefined,
          }),
        });

        if (!res.ok) {
          const payload = (await res.json().catch(() => ({}))) as { error?: string };
          if (res.status === 429 || payload.error === 'rate_limit_exceeded') {
            setStatus('error');
            setErrorMessage(f.rateLimitError);
            setTurnstileToken('');
            setTurnstileResetKey((prev) => prev + 1);
            return;
          }
          if (
            payload.error === 'missing_captcha_token' ||
            payload.error === 'captcha_verification_failed'
          ) {
            setStatus('error');
            setErrorMessage(f.captchaError);
            setTurnstileToken('');
            setTurnstileResetKey((prev) => prev + 1);
            return;
          }
          if (payload.error === 'invalid_email') {
            setStatus('error');
            setErrorMessage(f.invalidEmailError);
            return;
          }
          throw new Error(payload.error || 'Submission failed');
        }
      }

      setStatus('success');
      resetFormFields();
    } catch {
      setStatus('error');
      setErrorMessage(f.connectionError);
      setTurnstileToken('');
      setTurnstileResetKey((prev) => prev + 1);
    }
  };

  return (
    <div className="bg-[#1c1c1c] p-6 sm:p-10 rounded border border-white/10 shadow-2xl">
      {status === 'success' && (
        <div
          role="status"
          className="mb-6 p-4 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 flex items-center gap-3"
        >
          <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
          <p className="text-sm font-medium">{texts.orderSuccess}</p>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mb-6 p-4 rounded bg-rose-950/60 border border-rose-500/50 text-rose-200 flex items-center gap-3"
        >
          <AlertCircle className="w-6 h-6 text-rose-400 shrink-0" />
          <p className="text-sm font-medium">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="relative space-y-6">
        {/* Invisible Honeypot Field for Anti-Spam Bot Trap */}
        <div
          aria-hidden="true"
          className="sr-only opacity-0 pointer-events-none h-0 w-0 absolute -z-50 overflow-hidden"
        >
          <label htmlFor="exir-company-fax">Company Fax</label>
          <input
            id="exir-company-fax"
            type="text"
            name="company_fax"
            tabIndex={-1}
            autoComplete="off"
            value={companyFax}
            onChange={(e) => setCompanyFax(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.nameField} <span className="text-[#fab207]">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              required
              maxLength={100}
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm"
              placeholder={f.namePlaceholder}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.companyField}
            </label>
            <input
              type="text"
              name="company"
              maxLength={120}
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm"
              placeholder={f.companyPlaceholder}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.phoneField} <span className="text-[#fab207]">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              maxLength={30}
              dir="ltr"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm text-left"
              placeholder="+98 912 ..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.emailField}
            </label>
            <input
              type="email"
              name="email"
              maxLength={160}
              dir="ltr"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm text-left"
              placeholder="commercial@company.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.productField}
            </label>
            <select
              name="product"
              value={formData.product}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-[#18191b] border border-white/10 text-white focus:outline-none focus:border-[#fab207] transition-colors text-sm"
            >
              {PRODUCTS_DATA.map((p) => {
                const prodTitle = p.translations[lang]?.title || p.translations.fa.title;
                return (
                  <option key={p.slug} value={prodTitle} className="bg-[#1c1c1c] text-white">
                    {prodTitle}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.packageField}
            </label>
            <select
              name="packageType"
              value={formData.packageType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-[#18191b] border border-white/10 text-white focus:outline-none focus:border-[#fab207] transition-colors text-sm"
            >
              <option value="Bulk" className="bg-[#1c1c1c]">
                {f.bulkOption}
              </option>
              <option value="IBC" className="bg-[#1c1c1c]">
                {f.ibcOption}
              </option>
              <option value="Drum" className="bg-[#1c1c1c]">
                {f.drumOption}
              </option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.quantityField}
            </label>
            <input
              type="text"
              name="quantity"
              maxLength={80}
              value={formData.quantity}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm"
              placeholder={f.quantityPlaceholder}
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.messageField}
            </label>
            <textarea
              name="message"
              rows={4}
              maxLength={2000}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm"
              placeholder={f.messagePlaceholder}
            />
          </div>
        </div>

        <TurnstileWidget
          lang={lang}
          resetTrigger={turnstileResetKey}
          onVerify={handleTurnstileVerify}
          onExpire={handleTurnstileExpire}
        />

        <div>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded bg-[#fab207] hover:bg-white text-[#18191b] font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{f.submittingLabel}</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{texts.submitOrder}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

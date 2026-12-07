'use client';

import React, { useState } from 'react';
import { Language, COMMON_TEXTS, PRODUCTS_DATA } from '@/lib/content';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface OnlineOrderFormProps {
  lang: Language;
  defaultProduct?: string;
}

const FORM_LOCALIZED: Record<
  Language,
  {
    requiredError: string;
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
    requiredError: 'لطفاً نام و شماره تماس خود را وارد نمایید.',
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
  en: {
    requiredError: 'Please provide your full name and phone number.',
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
    requiredError: 'Lütfen adınızı ve telefon numaranızı giriniz.',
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
    requiredError: 'Пожалуйста, укажите ваше ФИО и номер телефона.',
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
    requiredError: 'يرجى إدخال الاسم الكامل ورقم الهاتف.',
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

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      setStatus('error');
      setErrorMessage(f.requiredError);
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }

      setStatus('success');
      setFormData({
        fullName: '',
        company: '',
        email: '',
        phone: '',
        product: PRODUCTS_DATA[0].translations[lang]?.title || '',
        packageType: 'Bulk',
        quantity: '',
        message: '',
      });
    } catch {
      setStatus('error');
      setErrorMessage(f.connectionError);
    }
  };

  return (
    <div className="bg-[#1c1c1c] p-6 sm:p-10 rounded border border-white/10 shadow-2xl">
      {status === 'success' && (
        <div className="mb-6 p-4 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
          <p className="text-sm font-medium">{texts.orderSuccess}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mb-6 p-4 rounded bg-rose-950/60 border border-rose-500/50 text-rose-200 flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-rose-400 shrink-0" />
          <p className="text-sm font-medium">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider mb-2">
              {texts.nameField} <span className="text-[#fab207]">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              required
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
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded bg-black/40 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#fab207] transition-colors text-sm"
              placeholder={f.messagePlaceholder}
            />
          </div>
        </div>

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

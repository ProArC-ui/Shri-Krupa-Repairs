import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  ImagePlus,
  MessageSquare,
  Send,
  AlertCircle,
  X,
} from 'lucide-react';
import {
  businessConfig,
  buildWhatsAppUrl,
  getWhatsAppEntries,
} from '../config/business';
import { useLanguage } from '../i18n/LanguageContext';

interface RepairFormProps {
  preselectedMachine?: string;
}

interface FormState {
  customerName: string;
  phoneNumber: string;
  district: string;
  villageLocation: string;
  machineType: string;
  serviceMode: 'Workshop Repair' | 'On-site Repair';
  problemDescription: string;
}

interface FormErrors {
  customerName?: string;
  phoneNumber?: string;
  district?: string;
  villageLocation?: string;
  machineType?: string;
  problemDescription?: string;
}

const initialFormState: FormState = {
  customerName: '',
  phoneNumber: '',
  district: 'Sindhudurg',
  villageLocation: '',
  machineType: 'Power Tiller',
  serviceMode: 'Workshop Repair',
  problemDescription: '',
};

function isValidIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  const normalized = cleaned.replace(/^(\+91|91|0)/, '');
  return /^[6-9]\d{9}$/.test(normalized);
}

export function RepairForm({ preselectedMachine }: RepairFormProps) {
  const { t } = useLanguage();
  const whatsappEntries = getWhatsAppEntries();
  const [form, setForm] = useState<FormState>(initialFormState);
  const [selectedWhatsapp, setSelectedWhatsapp] = useState<string>(
    whatsappEntries[0]?.raw ?? ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedMachine) {
      setForm((prev) => ({ ...prev, machineType: preselectedMachine }));
    }
  }, [preselectedMachine]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      next.customerName = t.form.errors.name;
    }
    if (!form.phoneNumber.trim()) {
      next.phoneNumber = t.form.errors.phoneRequired;
    } else if (!isValidIndianMobile(form.phoneNumber)) {
      next.phoneNumber = t.form.errors.phoneInvalid;
    }
    if (!form.district.trim()) {
      next.district = t.form.errors.district;
    }
    if (!form.villageLocation.trim()) {
      next.villageLocation = t.form.errors.village;
    }
    if (!form.machineType.trim()) {
      next.machineType = t.form.errors.machine;
    }
    if (!form.problemDescription.trim() || form.problemDescription.trim().length < 10) {
      next.problemDescription = t.form.errors.problem;
    }
    return next;
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoFile(file);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoFile(null);
    setPhotoPreviewUrl(null);
  };

  const buildSummaryText = () => {
    const locationText = `${form.villageLocation.trim()}, ${form.district}, Maharashtra`;
    const lines = [
      `Hello ${businessConfig.name}!`,
      '',
      'I need machinery repair assistance.',
      '',
      `Name: ${form.customerName.trim()}`,
      `Phone: ${form.phoneNumber.trim()}`,
      `Machine: ${form.machineType}`,
      `Problem: ${form.problemDescription.trim()}`,
      `Location: ${locationText}`,
      `Service type: ${form.serviceMode}`,
    ];
    if (photoFile) {
      lines.push(`Photo: Selected (${photoFile.name}) — will attach in WhatsApp chat`);
    }
    lines.push('', 'Please contact me.');
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = buildSummaryText();
    setSubmittedMessage(message);
    setCopied(false);

    const waUrl = buildWhatsAppUrl(message, selectedWhatsapp);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const modeOptions: Array<{ value: 'Workshop Repair' | 'On-site Repair'; label: string }> = [
    { value: 'Workshop Repair', label: t.form.workshopMode },
    { value: 'On-site Repair', label: t.form.onsiteMode },
  ];

  return (
    <section
      id="repair-form"
      className="relative border-t border-white/5 bg-[#101214] py-16 sm:py-20 lg:py-24"
    >
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
            {t.form.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl lg:text-5xl">
            {t.form.titleStart}{' '}
            <span className="text-[#FF6B1A]">{t.form.titleAccent}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#A8ADB2] sm:text-base">
            {t.form.subtitle}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-2xl border border-white/10 bg-[#191D20] p-6 shadow-2xl sm:p-8"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Service Mode Toggle */}
            <div>
              <span className="block text-sm font-medium text-[#F5F5F5]">
                {t.form.servicePreference} <span className="text-[#FF6B1A]">*</span>
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {modeOptions.map((mode) => {
                  const selected = form.serviceMode === mode.value;
                  return (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, serviceMode: mode.value }))}
                      className={`flex min-h-[48px] touch-manipulation items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] ${
                        selected
                          ? 'border-[#FF6B1A] bg-[#FF6B1A]/15 text-[#F5F5F5]'
                          : 'border-white/10 bg-[#22272B] text-[#A8ADB2] hover:border-white/25'
                      }`}
                    >
                      <span>{mode.label}</span>
                      <span
                        className={`h-3.5 w-3.5 rounded-full border ${
                          selected
                            ? 'border-[#FF6B1A] bg-[#FF6B1A]'
                            : 'border-[#A8ADB2]/50 bg-transparent'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Phone */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="customerName"
                  className="block text-sm font-medium text-[#F5F5F5]"
                >
                  {t.form.customerName} <span className="text-[#FF6B1A]">*</span>
                </label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  autoComplete="name"
                  placeholder={t.form.customerNamePlaceholder}
                  value={form.customerName}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, customerName: e.target.value }));
                    if (errors.customerName) {
                      setErrors((prev) => ({ ...prev, customerName: undefined }));
                    }
                  }}
                  className="mt-2 block w-full rounded-lg border border-white/10 bg-[#22272B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A8ADB2]/60 focus:border-[#FF6B1A] focus:outline-none focus:ring-1 focus:ring-[#FF6B1A]"
                />
                {errors.customerName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF9D45]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.customerName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-medium text-[#F5F5F5]"
                >
                  {t.form.phoneNumber} <span className="text-[#FF6B1A]">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t.form.phonePlaceholder}
                  value={form.phoneNumber}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, phoneNumber: e.target.value }));
                    if (errors.phoneNumber) {
                      setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                    }
                  }}
                  className="mt-2 block w-full rounded-lg border border-white/10 bg-[#22272B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A8ADB2]/60 focus:border-[#FF6B1A] focus:outline-none focus:ring-1 focus:ring-[#FF6B1A]"
                />
                {errors.phoneNumber && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF9D45]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phoneNumber}</span>
                  </p>
                )}
              </div>
            </div>

            {/* District & Village */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="district"
                  className="block text-sm font-medium text-[#F5F5F5]"
                >
                  {t.form.district} <span className="text-[#FF6B1A]">*</span>
                </label>
                <select
                  id="district"
                  name="district"
                  value={form.district}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, district: e.target.value }));
                    if (errors.district) {
                      setErrors((prev) => ({ ...prev, district: undefined }));
                    }
                  }}
                  className="mt-2 block w-full rounded-lg border border-white/10 bg-[#22272B] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#FF6B1A] focus:outline-none focus:ring-1 focus:ring-[#FF6B1A]"
                >
                  {businessConfig.maharashtraDistricts.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
                {errors.district && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF9D45]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.district}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="villageLocation"
                  className="block text-sm font-medium text-[#F5F5F5]"
                >
                  {t.form.villageLocation} <span className="text-[#FF6B1A]">*</span>
                </label>
                <input
                  id="villageLocation"
                  name="villageLocation"
                  type="text"
                  placeholder={t.form.villagePlaceholder}
                  value={form.villageLocation}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, villageLocation: e.target.value }));
                    if (errors.villageLocation) {
                      setErrors((prev) => ({ ...prev, villageLocation: undefined }));
                    }
                  }}
                  className="mt-2 block w-full rounded-lg border border-white/10 bg-[#22272B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A8ADB2]/60 focus:border-[#FF6B1A] focus:outline-none focus:ring-1 focus:ring-[#FF6B1A]"
                />
                {errors.villageLocation && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF9D45]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.villageLocation}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Machine Type */}
            <div>
              <label
                htmlFor="machineType"
                className="block text-sm font-medium text-[#F5F5F5]"
              >
                {t.form.machineType} <span className="text-[#FF6B1A]">*</span>
              </label>
              <select
                id="machineType"
                name="machineType"
                value={form.machineType}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, machineType: e.target.value }));
                  if (errors.machineType) {
                    setErrors((prev) => ({ ...prev, machineType: undefined }));
                  }
                }}
                className="mt-2 block w-full rounded-lg border border-white/10 bg-[#22272B] px-4 py-3 text-sm text-[#F5F5F5] focus:border-[#FF6B1A] focus:outline-none focus:ring-1 focus:ring-[#FF6B1A]"
              >
                {businessConfig.servicesList.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
              {errors.machineType && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF9D45]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.machineType}</span>
                </p>
              )}
            </div>

            {/* Problem Description */}
            <div>
              <label
                htmlFor="problemDescription"
                className="block text-sm font-medium text-[#F5F5F5]"
              >
                {t.form.problemDescription} <span className="text-[#FF6B1A]">*</span>
              </label>
              <textarea
                id="problemDescription"
                name="problemDescription"
                rows={4}
                placeholder={t.form.problemPlaceholder}
                value={form.problemDescription}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, problemDescription: e.target.value }));
                  if (errors.problemDescription) {
                    setErrors((prev) => ({ ...prev, problemDescription: undefined }));
                  }
                }}
                className="mt-2 block w-full rounded-lg border border-white/10 bg-[#22272B] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A8ADB2]/60 focus:border-[#FF6B1A] focus:outline-none focus:ring-1 focus:ring-[#FF6B1A]"
              />
              {errors.problemDescription && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF9D45]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.problemDescription}</span>
                </p>
              )}
            </div>

            {/* Optional Machine Photo Upload */}
            <div>
              <span className="block text-sm font-medium text-[#F5F5F5]">
                {t.form.machinePhoto}{' '}
                <span className="text-xs font-normal text-[#A8ADB2]">{t.form.optional}</span>
              </span>
              {!photoPreviewUrl ? (
                <label
                  htmlFor="machinePhoto"
                  className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-white/20 bg-[#22272B]/70 px-4 py-4 text-sm text-[#A8ADB2] transition-colors hover:border-[#FF6B1A]/60 hover:text-[#F5F5F5]"
                >
                  <ImagePlus className="h-5 w-5 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                  <span>{t.form.photoHint}</span>
                  <input
                    id="machinePhoto"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="sr-only"
                  />
                </label>
              ) : (
                <div className="mt-2 flex items-center gap-4 rounded-lg border border-white/10 bg-[#22272B] p-3">
                  <img
                    src={photoPreviewUrl}
                    alt="Selected machine preview"
                    className="h-16 w-20 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#F5F5F5]">
                      {photoFile?.name}
                    </p>
                    <p className="text-xs text-[#A8ADB2]">{t.form.photoReady}</p>
                  </div>
                  <button
                    type="button"
                    onClick={clearPhoto}
                    aria-label="Remove selected photo"
                    className="flex h-9 w-9 items-center justify-center rounded-md bg-[#191D20] text-[#A8ADB2] hover:text-[#F5F5F5]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* WhatsApp Recipient Selection */}
            {whatsappEntries.length > 1 && (
              <div>
                <span className="block text-sm font-medium text-[#F5F5F5]">
                  {t.form.whatsappRecipient}
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {whatsappEntries.map((entry, idx) => {
                    const isSelected = selectedWhatsapp === entry.raw;
                    return (
                      <button
                        key={entry.raw}
                        type="button"
                        onClick={() => setSelectedWhatsapp(entry.raw)}
                        className={`flex min-h-[46px] touch-manipulation items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] ${
                          isSelected
                            ? 'border-[#FF6B1A] bg-[#FF6B1A]/15 text-[#F5F5F5]'
                            : 'border-white/10 bg-[#22272B] text-[#A8ADB2] hover:border-white/25'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                          <span>
                            {t.contact.whatsappPrefix} {idx + 1}: {entry.display}
                          </span>
                        </span>
                        <span
                          className={`h-3.5 w-3.5 rounded-full border ${
                            isSelected
                              ? 'border-[#FF6B1A] bg-[#FF6B1A]'
                              : 'border-[#A8ADB2]/50 bg-transparent'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full touch-manipulation items-center justify-center gap-2.5 rounded-lg accent-gradient px-6 py-3.5 text-base font-bold text-[#101214] shadow-lg shadow-[#FF6B1A]/20 transition-transform hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.form.submitBtn}</span>
              </button>
            </div>
          </form>

          {/* Submission Feedback */}
          {submittedMessage && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-xl border border-[#FF6B1A]/40 bg-[#22272B] p-5"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B1A]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-bold text-[#F5F5F5] uppercase">
                    {t.form.summaryTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#A8ADB2]">{t.form.summaryHint}</p>
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-[#101214] p-3 text-xs leading-relaxed text-[#F5F5F5]/90 whitespace-pre-wrap">
                    {submittedMessage}
                  </pre>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {whatsappEntries.map((entry, idx) => (
                      <a
                        key={entry.raw}
                        href={entry.buildUrl(submittedMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg accent-gradient px-4 py-2 text-xs font-bold text-[#101214]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {t.contact.whatsappPrefix} {idx + 1} ({entry.display})
                        </span>
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#191D20] px-4 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF6B1A]/50"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#FF9D45]" aria-hidden="true" />
                      <span>{copied ? t.form.copiedBtn : t.form.copyBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

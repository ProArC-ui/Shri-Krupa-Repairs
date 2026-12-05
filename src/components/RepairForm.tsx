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
  hasConfiguredWhatsApp,
} from '../config/business';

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

/**
 * Validates a standard 10-digit Indian mobile number (starting with 6-9),
 * optionally prefixed with +91 or 0.
 */
function isValidIndianMobile(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  const normalized = cleaned.replace(/^(\+91|91|0)/, '');
  return /^[6-9]\d{9}$/.test(normalized);
}

export function RepairForm({ preselectedMachine }: RepairFormProps) {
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
      next.customerName = 'Please enter your name (at least 2 characters).';
    }
    if (!form.phoneNumber.trim()) {
      next.phoneNumber = 'Please enter your mobile number.';
    } else if (!isValidIndianMobile(form.phoneNumber)) {
      next.phoneNumber =
        'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).';
    }
    if (!form.district.trim()) {
      next.district = 'Please select your district.';
    }
    if (!form.villageLocation.trim()) {
      next.villageLocation = 'Please enter your village, town, or site location.';
    }
    if (!form.machineType.trim()) {
      next.machineType = 'Please select the machine type.';
    }
    if (!form.problemDescription.trim() || form.problemDescription.trim().length < 10) {
      next.problemDescription =
        'Please describe the machinery issue (at least 10 characters).';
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

  return (
    <section
      id="repair-form"
      className="relative border-t border-white/5 bg-[#101214] py-16 sm:py-20 lg:py-24"
    >
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#FF9D45] uppercase">
            WhatsApp-Ready Enquiry
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F5F5F5] uppercase sm:text-4xl lg:text-5xl">
            Request a <span className="text-[#FF6B1A]">Machinery Repair</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#A8ADB2] sm:text-base">
            Share your machine details and location below. Submitting prepares a
            structured repair enquiry ready to send directly via WhatsApp.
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
                Service Preference <span className="text-[#FF6B1A]">*</span>
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(['Workshop Repair', 'On-site Repair'] as const).map((mode) => {
                  const selected = form.serviceMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, serviceMode: mode }))}
                      className={`flex min-h-[48px] items-center justify-between rounded-lg border px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] ${
                        selected
                          ? 'border-[#FF6B1A] bg-[#FF6B1A]/15 text-[#F5F5F5]'
                          : 'border-white/10 bg-[#22272B] text-[#A8ADB2] hover:border-white/25'
                      }`}
                    >
                      <span>{mode}</span>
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
                  Customer Name <span className="text-[#FF6B1A]">*</span>
                </label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name…"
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
                  Mobile Number <span className="text-[#FF6B1A]">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit Indian mobile number…"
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
                  District (Maharashtra) <span className="text-[#FF6B1A]">*</span>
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
                  Village / Town / Location <span className="text-[#FF6B1A]">*</span>
                </label>
                <input
                  id="villageLocation"
                  name="villageLocation"
                  type="text"
                  placeholder="e.g., Devgad, Kankavli, Ratnagiri…"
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
                Machine Type <span className="text-[#FF6B1A]">*</span>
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
                Problem Description <span className="text-[#FF6B1A]">*</span>
              </label>
              <textarea
                id="problemDescription"
                name="problemDescription"
                rows={4}
                placeholder="Describe the machine issue, noise, starting trouble, or parts needed…"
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
                Machine Photo <span className="text-xs font-normal text-[#A8ADB2]">(Optional)</span>
              </span>
              {!photoPreviewUrl ? (
                <label
                  htmlFor="machinePhoto"
                  className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-white/20 bg-[#22272B]/70 px-4 py-4 text-sm text-[#A8ADB2] transition-colors hover:border-[#FF6B1A]/60 hover:text-[#F5F5F5]"
                >
                  <ImagePlus className="h-5 w-5 shrink-0 text-[#FF6B1A]" aria-hidden="true" />
                  <span>
                    Select a photo of the machine or fault area (you can attach it
                    directly in WhatsApp chat after opening).
                  </span>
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
                    <p className="text-xs text-[#A8ADB2]">
                      Ready to attach in WhatsApp chat.
                    </p>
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
                  Send WhatsApp Enquiry To
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {whatsappEntries.map((entry, idx) => {
                    const isSelected = selectedWhatsapp === entry.raw;
                    return (
                      <button
                        key={entry.raw}
                        type="button"
                        onClick={() => setSelectedWhatsapp(entry.raw)}
                        className={`flex min-h-[46px] items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B1A] ${
                          isSelected
                            ? 'border-[#FF6B1A] bg-[#FF6B1A]/15 text-[#F5F5F5]'
                            : 'border-white/10 bg-[#22272B] text-[#A8ADB2] hover:border-white/25'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <MessageSquare className="h-4 w-4 text-[#FF6B1A]" aria-hidden="true" />
                          <span>
                            WhatsApp {idx + 1}: {entry.display}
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
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-lg accent-gradient px-6 py-3.5 text-base font-bold text-[#101214] shadow-lg shadow-[#FF6B1A]/20 transition-transform hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF9D45]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Prepare &amp; Send via WhatsApp</span>
              </button>
              {!hasConfiguredWhatsApp() && (
                <p className="mt-2.5 text-center text-xs text-[#A8ADB2]">
                  Note: Workshop WhatsApp number is pending configuration in{' '}
                  <code className="text-[#FF9D45]">src/config/business.ts</code>.
                  Submitting prepares your enquiry text for WhatsApp.
                </p>
              )}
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
                    Enquiry Prepared for WhatsApp
                  </h3>
                  <p className="mt-1 text-xs text-[#A8ADB2]">
                    If WhatsApp did not open automatically, use the button below or
                    copy your enquiry details.
                  </p>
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
                          WhatsApp {idx + 1} ({entry.display})
                        </span>
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#191D20] px-4 py-2 text-xs font-semibold text-[#F5F5F5] hover:border-[#FF6B1A]/50"
                    >
                      <Copy className="h-3.5 w-3.5 text-[#FF9D45]" aria-hidden="true" />
                      <span>{copied ? 'Copied!' : 'Copy Enquiry Text'}</span>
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

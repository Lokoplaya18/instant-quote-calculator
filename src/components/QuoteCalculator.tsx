"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Home,
  Lock,
  Phone,
  RotateCcw,
  Ruler,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  clientConfig,
  type ServiceIconName,
  type ServiceOption,
  type SizeOption,
  type UrgencyOption,
} from "@/config/clientConfig";
import { calculateEstimate, formatTelHref } from "@/lib/calculateEstimate";

type Step = "welcome" | "service" | "size" | "urgency" | "contact" | "result";

interface LeadFormState {
  name: string;
  phone: string;
  zipCode: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  zipCode?: string;
}

const STEP_INDEX: Record<Exclude<Step, "welcome" | "result">, number> = {
  service: 1,
  size: 2,
  urgency: 3,
  contact: 4,
};

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case "home":
      return <Home className="h-5 w-5" aria-hidden="true" />;
    case "wrench":
      return <Wrench className="h-5 w-5" aria-hidden="true" />;
    case "search":
      return <Search className="h-5 w-5" aria-hidden="true" />;
  }
}

export function QuoteCalculator() {
  const [step, setStep] = useState<Step>("welcome");
  const [selectedService, setSelectedService] = useState<ServiceOption | null>(
    null
  );
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [selectedUrgency, setSelectedUrgency] = useState<UrgencyOption | null>(
    null
  );
  const [form, setForm] = useState<LeadFormState>({
    name: "",
    phone: "",
    zipCode: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [inspectionRequested, setInspectionRequested] = useState(false);

  const handleSelectService = (service: ServiceOption) => {
    setSelectedService(service);
    setStep("size");
  };

  const handleSelectSize = (size: SizeOption) => {
    setSelectedSize(size);
    setStep("urgency");
  };

  const handleSelectUrgency = (urgency: UrgencyOption) => {
    setSelectedUrgency(urgency);
    setStep("contact");
  };

  const handleBack = () => {
    if (step === "service") setStep("welcome");
    else if (step === "size") setStep("service");
    else if (step === "urgency") setStep("size");
    else if (step === "contact") setStep("urgency");
  };

  const handleReset = () => {
    setSelectedService(null);
    setSelectedSize(null);
    setSelectedUrgency(null);
    setForm({ name: "", phone: "", zipCode: "" });
    setErrors({});
    setInspectionRequested(false);
    setStep("welcome");
  };

  const validateLeadForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const phoneDigits = form.phone.replace(/\D/g, "");
    const trimmedZip = form.zipCode.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (phoneDigits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit US phone number.";
    }
    if (!/^\d{5}$/.test(trimmedZip)) {
      nextErrors.zipCode = "Please enter a valid 5-digit ZIP code.";
    }

    return nextErrors;
  };

  const handleSubmitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateLeadForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!selectedService || !selectedSize || !selectedUrgency) {
      return;
    }

    const estimate = calculateEstimate(
      selectedService,
      selectedSize,
      selectedUrgency
    );

    const leadPayload = {
      company: clientConfig.companyName,
      city: clientConfig.city,
      submittedAt: new Date().toISOString(),
      contact: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        zipCode: form.zipCode.trim(),
      },
      selections: {
        service: selectedService.label,
        size: `${selectedSize.label} (${selectedSize.sqftRange})`,
        urgency: selectedUrgency.label,
      },
      estimate: {
        min: estimate.min,
        max: estimate.max,
        formatted: estimate.formattedRange,
      },
    };

    console.log("[Instant Quote Lead]", leadPayload);
    setErrors({});
    setStep("result");
  };

  const handleScheduleInspection = () => {
    setInspectionRequested(true);
    console.log("[Free Inspection Requested]", {
      name: form.name.trim(),
      phone: form.phone.trim(),
      zipCode: form.zipCode.trim(),
      requestedAt: new Date().toISOString(),
    });
  };

  const currentStepNumber =
    step !== "welcome" && step !== "result" ? STEP_INDEX[step] : null;

  const estimate =
    selectedService && selectedSize && selectedUrgency
      ? calculateEstimate(selectedService, selectedSize, selectedUrgency)
      : null;

  return (
    <section className="w-full rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-8">
      {currentStepNumber !== null && (
        <div className="mb-6">
          <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={handleBack}
              className="brand-ring inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </button>
            <span>Step {currentStepNumber} of 4</span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-valuenow={currentStepNumber}
            aria-valuemin={1}
            aria-valuemax={4}
            aria-label={`Step ${currentStepNumber} of 4`}
          >
            <div
              className="brand-bg h-full rounded-full transition-all duration-300"
              style={{ width: `${(currentStepNumber / 4) * 100}%` }}
            />
          </div>
        </div>
      )}

      {step === "welcome" && (
        <div className="flex flex-col items-center py-3 text-center sm:py-5">
          <div className="brand-soft-bg brand-soft-border brand-text mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold sm:text-sm">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{clientConfig.trustBadge}</span>
          </div>

          <h1 className="max-w-lg text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl sm:leading-tight">
            {clientConfig.heroTitle}
          </h1>

          <p className="mt-3.5 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            {clientConfig.heroSubtitle}
          </p>

          <button
            type="button"
            onClick={() => setStep("service")}
            className="brand-bg brand-ring mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold text-white shadow-sm transition sm:w-auto sm:min-w-64"
          >
            <span>{clientConfig.ctaStartLabel}</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 sm:text-sm">
            {clientConfig.trustHighlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="brand-text h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {step === "service" && (
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            What type of roofing service do you need?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Select an option to continue automatically.
          </p>

          <div className="mt-6 grid gap-3">
            {clientConfig.serviceOptions.map((option) => {
              const isSelected = selectedService?.id === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectService(option)}
                  className={`option-card brand-ring group flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left sm:p-5 ${
                    isSelected
                      ? "brand-border brand-soft-bg"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="brand-soft-bg brand-text flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <ServiceIcon name={option.icon} />
                    </div>
                    <div>
                      <p className="text-base font-semibold text-slate-900">
                        {option.label}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {option.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === "size" && (
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            What is the approximate size of your home?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            A rough estimate is all we need to calculate your range.
          </p>

          <div className="mt-6 grid gap-3">
            {clientConfig.sizeOptions.map((option) => {
              const isSelected = selectedSize?.id === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectSize(option)}
                  className={`option-card brand-ring group flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left sm:p-5 ${
                    isSelected
                      ? "brand-border brand-soft-bg"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="brand-soft-bg brand-text flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <Ruler className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-semibold text-slate-900">
                          {option.label}
                        </p>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                          {option.sqftRange}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {option.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === "urgency" && (
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            How soon do you need this done?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Let us know your timeline so we can tailor your estimate.
          </p>

          <div className="mt-6 grid gap-3">
            {clientConfig.urgencyOptions.map((option) => {
              const isSelected = selectedUrgency?.id === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectUrgency(option)}
                  className={`option-card brand-ring group flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left sm:p-5 ${
                    isSelected
                      ? "brand-border brand-soft-bg"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="brand-soft-bg brand-text flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-semibold text-slate-900">
                          {option.label}
                        </p>
                        {option.badge && (
                          <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                            {option.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {option.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-slate-700"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === "contact" && (
        <div>
          <div className="brand-soft-bg brand-text mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Your estimate is ready</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Where should we unlock your instant estimate?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Enter your details below to view your personalized price range
            immediately.
          </p>

          <form
            onSubmit={handleSubmitContact}
            noValidate
            className="mt-6 space-y-4"
          >
            <div>
              <label
                htmlFor="lead-name"
                className="block text-sm font-medium text-slate-700"
              >
                Full Name
              </label>
              <input
                id="lead-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jordan Miller"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                aria-invalid={Boolean(errors.name)}
                className="brand-ring mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="lead-phone"
                  className="block text-sm font-medium text-slate-700"
                >
                  Phone Number
                </label>
                <input
                  id="lead-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(512) 555-0148"
                  value={form.phone}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) {
                      setErrors((prev) => ({ ...prev, phone: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  className="brand-ring mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lead-zip"
                  className="block text-sm font-medium text-slate-700"
                >
                  ZIP Code
                </label>
                <input
                  id="lead-zip"
                  name="zipCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  autoComplete="postal-code"
                  placeholder="78701"
                  value={form.zipCode}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, "");
                    setForm((prev) => ({ ...prev, zipCode: digitsOnly }));
                    if (errors.zipCode) {
                      setErrors((prev) => ({ ...prev, zipCode: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.zipCode)}
                  className="brand-ring mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400"
                />
                {errors.zipCode && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {errors.zipCode}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="brand-bg brand-ring mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-semibold text-white shadow-sm transition"
            >
              <span>Unlock My Instant Estimate</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Your information stays private with {clientConfig.companyName}.
                No spam, ever.
              </span>
            </p>
          </form>
        </div>
      )}

      {step === "result" &&
        estimate &&
        selectedService &&
        selectedSize &&
        selectedUrgency && (
          <div>
            <div className="text-center">
              <div className="brand-soft-bg brand-text mx-auto mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Estimate Ready for {form.name.trim()}</span>
              </div>

              <p className="text-sm font-medium text-slate-600">
                Your Estimated Price Range
              </p>
              <p className="brand-text mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {estimate.formattedRange}
              </p>
              <p className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
                Based on typical {clientConfig.city} pricing for your home size
                and project scope. Final pricing is confirmed after a free
                on-site inspection.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Your Project Summary
              </h3>
              <dl className="mt-3 divide-y divide-slate-200/80 text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-slate-600">Service</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedService.label}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-slate-600">Home Size</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedSize.label} ({selectedSize.sqftRange})
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-slate-600">Timeline</dt>
                  <dd className="font-semibold text-slate-900">
                    {selectedUrgency.label}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-slate-600">ZIP Code</dt>
                  <dd className="font-semibold text-slate-900">
                    {form.zipCode.trim()}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={formatTelHref(clientConfig.phone)}
                className="brand-bg brand-ring inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition sm:text-base"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {clientConfig.phone}</span>
              </a>

              <button
                type="button"
                onClick={handleScheduleInspection}
                disabled={inspectionRequested}
                className={`brand-ring inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition sm:text-base ${
                  inspectionRequested
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "brand-border brand-text hover:brand-soft-bg bg-white"
                }`}
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>
                  {inspectionRequested
                    ? "Inspection Request Received"
                    : clientConfig.ctaBookLabel}
                </span>
              </button>
            </div>

            {inspectionRequested && (
              <p className="mt-3 rounded-lg bg-emerald-50 px-3.5 py-2.5 text-center text-xs font-medium text-emerald-800">
                Thanks, {form.name.trim()}! A local specialist from{" "}
                {clientConfig.companyName} will reach out to {form.phone.trim()}{" "}
                shortly to confirm your free on-site inspection.
              </p>
            )}

            <div className="mt-6 border-t border-slate-200/80 pt-4 text-center">
              <button
                type="button"
                onClick={handleReset}
                className="brand-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition hover:text-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start a new estimate</span>
              </button>
            </div>
          </div>
        )}
    </section>
  );
}

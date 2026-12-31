import type {
  ServiceOption,
  SizeOption,
  UrgencyOption,
} from "@/config/clientConfig";

export interface EstimateRange {
  min: number;
  max: number;
  formattedRange: string;
}

function roundToNearest(value: number, step: number): number {
  return Math.round(value / step) * step;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateEstimate(
  service: ServiceOption,
  size: SizeOption,
  urgency: UrgencyOption
): EstimateRange {
  const rawMin = service.baseMin * size.multiplier * urgency.multiplier;
  const rawMax = service.baseMax * size.multiplier * urgency.multiplier;

  const roundingStep = rawMax >= 2000 ? 100 : 25;
  const min = Math.max(roundingStep, roundToNearest(rawMin, roundingStep));
  const max = Math.max(
    min + roundingStep,
    roundToNearest(rawMax, roundingStep)
  );

  return {
    min,
    max,
    formattedRange: `${formatCurrency(min)} – ${formatCurrency(max)}`,
  };
}

export function formatTelHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { clientConfig } from "@/config/clientConfig";
import { formatTelHref } from "@/lib/calculateEstimate";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="brand-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                {clientConfig.companyName}
              </p>
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">Serving {clientConfig.city}</span>
              </p>
            </div>
          </div>

          <a
            href={formatTelHref(clientConfig.phone)}
            className="brand-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:px-3.5 sm:text-sm"
          >
            <Phone className="brand-text h-3.5 w-3.5" aria-hidden="true" />
            <span>{clientConfig.phone}</span>
          </a>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-10">
        <QuoteCalculator />
      </main>

      <footer className="border-t border-slate-200/70 bg-white py-4">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-1 px-4 text-center text-xs text-slate-500 sm:flex-row sm:px-6 sm:text-left">
          <p>
            © {new Date().getFullYear()} {clientConfig.companyName} ·{" "}
            {clientConfig.city}
          </p>
          <p>Estimates are preliminary ranges prior to on-site inspection.</p>
        </div>
      </footer>
    </div>
  );
}

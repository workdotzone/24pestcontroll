import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import FaqAccordion from "@/components/faq/FaqAccordion";
import type { FaqItem } from "@/lib/content/types";

const QUICK_FACTS = [
  {
    icon: Clock,
    title: "Treatment time",
    detail: "Time varies with the pest, treatment plan and property size.",
  },
  {
    icon: ShieldCheck,
    title: "Preparation & precautions",
    detail: "Your technician explains preparation, re-entry and any relevant precautions for occupants or pets.",
  },
  {
    icon: MapPin,
    title: "Local Mumbai Coverage",
    detail: "Scheduled visits are available across Mumbai, Thane, Navi Mumbai and Pune; confirm timing when booking.",
  },
];

export default function FAQ({ faqs }: { faqs: FaqItem[] }) {
  if (!faqs.length) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#f7faf2] via-white to-[#f4f9ec] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#90B800]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#E1E100]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#90B800]/40 bg-[#063B00] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#E1E100] shadow-sm">
              <HelpCircle className="h-4 w-4 text-[#90B800]" aria-hidden="true" />
              <span>Pest Control Knowledge Base</span>
            </div>

            <h2
              id="faq-heading"
              className="text-3xl font-extrabold leading-tight tracking-tight text-[#063B00] sm:text-4xl lg:text-[42px]"
            >
              Pest Control{" "}
              <span className="bg-gradient-to-r from-[#266210] to-[#90B800] bg-clip-text text-transparent">
                FAQs
              </span>{" "}
              in Mumbai
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#063B00]/75 sm:text-lg">
              Clear, honest answers about chemical safety, pre-treatment preparation, service
              pricing, warranty terms, and follow-up visits for residential and commercial{" "}
              <strong>pest control in Mumbai</strong>.
            </p>

            <aside
              aria-label="Quick pre-booking guide"
              className="mt-8 rounded-3xl border border-[#90B800]/30 bg-[#063B00] p-6 text-white shadow-xl sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#90B800]/20 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E1E100] text-[#063B00]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#90B800]">
                      Before You Book
                    </p>
                    <h3 className="text-base font-extrabold text-white">
                      Quick Treatment Guide
                    </h3>
                  </div>
                </div>
                <span className="rounded-full bg-[#266210] px-3 py-1 text-xs font-bold text-[#E1E100]">
                  {faqs.length} Answers
                </span>
              </div>

              <ul className="space-y-4">
                {QUICK_FACTS.map(({ icon: Icon, title, detail }) => (
                  <li key={title} className="flex items-start gap-3">
                    <Icon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E1E100]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-white">{title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/75">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#90B800]/20 pt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E1E100] px-5 py-2.5 text-xs font-extrabold text-[#063B00] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>Ask a Pest Expert</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#90B800]/40 bg-[#266210]/50 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#E1E100] hover:text-[#E1E100]"
                >
                  <span>View Services</span>
                </Link>
              </div>
            </aside>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-[#266210]/15 bg-white p-5 shadow-[0_20px_50px_-20px_rgba(6,59,0,0.12)] sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#266210]/10 pb-4">
                <p className="text-sm font-extrabold uppercase tracking-wider text-[#063B00]">
                  Common Questions &amp; Expert Answers
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f9ec] px-3 py-1 text-xs font-bold text-[#266210]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#266210]" aria-hidden="true" />
                  <span>Updated for Mumbai Homes &amp; Offices</span>
                </span>
              </div>

              <FaqAccordion faqs={faqs} group="home-faq" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
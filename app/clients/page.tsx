import type { Metadata } from "next";
import Link from "next/link";
import Clients from "@/components/home/Clients";
import PageFaqSection from "@/components/faq/PageFaqSection";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import { getClients, getReviews } from "@/lib/data";
import { SITE, absoluteUrl } from "@/lib/site";

const title = `Business Pest Control in Mumbai | ${SITE.name}`;
const description =
  "Explore business pest-management information, published customer reviews and service options for workplaces and housing societies in Mumbai and nearby areas.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: absoluteUrl("/clients") },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title,
    description,
    url: absoluteUrl("/clients"),
    siteName: SITE.name,
    images: [{ url: SITE.defaultOgImage, width: 1200, height: 630, alt: title }],
  },
};

export default async function ClientsPage() {
  const [clients, reviewData] = await Promise.all([getClients(), getReviews({ limit: 6 })]);

  return (
    <>
      <section className="relative overflow-hidden bg-[#063B00] px-4 py-16 text-white sm:px-6 md:py-20 lg:px-8">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[3rem] border-[#266210]/60" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#E1E100]">Homes · Workplaces · Housing societies</p>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Pest management for Mumbai businesses</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-white/80">
            Find the client profiles and customer feedback that have been published by {SITE.name}. Contact the team to discuss a pest problem at your property.
          </p>
          <Link href="/book-now" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#E1E100] px-6 py-3 font-extrabold text-[#063B00] transition hover:bg-[#90B800]">
            Request an inspection
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {clients.length > 0 ? (
          <Clients clients={clients} heading="Published business profiles" />
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900">Business profiles</h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              No client profiles have been published yet. This section will display profiles added by the site administrator.
            </p>
          </div>
        )}
      </section>

      {reviewData.stats.count > 0 && (
        <ReviewsSection
          id="client-reviews"
          heading="Customer reviews"
          description="Published feedback from customers who have used our pest-management services."
          reviews={reviewData.reviews}
          stats={reviewData.stats}
        />
      )}

      <PageFaqSection page="clients" path="/clients" />
    </>
  );
}

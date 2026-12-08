import type { Metadata } from "next";
import PageFaqSection from "@/components/faq/PageFaqSection";
import Link from "next/link";
import { MapPin, PhoneCall, Mail, Clock, ShieldCheck } from "lucide-react";
import { BUSINESS_ID, SITE, absoluteUrl } from "@/lib/site";
import ContactForm from "@/components/forms/ContactForm";
import { JsonLd } from "@/components/faq/FaqAccordion";

// 🚀 SEO METADATA FOR CONTACT PAGE
export const metadata: Metadata = {
  title: "Contact Us — Pest Control in Mumbai",
  alternates: { canonical: absoluteUrl("/contact") },
  description: `Contact ${SITE.name} to discuss pest management for your property in Mumbai, Thane, Navi Mumbai and Pune. Call ${SITE.phoneDisplay} or email our team.`,
  keywords: ["Contact pest control Mumbai", "Pest control Dahisar", "Pest control phone number", "Book pest control online", "24 Pest Control contact"],
  openGraph: {
    title: "Contact 24 Pest Control in Mumbai",
    description: "Our pest professionals are always ready to answer your queries. Get a free inspection today.",
    url: absoluteUrl("/contact"),
    images: [{ url: SITE.defaultOgImage, width: 1200, height: 630, alt: "Contact 24 Pest Control" }],
  }
};

export default function ContactPage() {
  // 🚀 LocalBusiness Schema for Google Local SEO
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "name": SITE.name,
    "image": absoluteUrl(SITE.logo),
    "@id": BUSINESS_ID,
    "url": absoluteUrl("/"),
    "telephone": SITE.phone,
    "email": SITE.email,
    "address": {
      "@type": "PostalAddress",
      ...SITE.address,
    },
    "geo": { "@type": "GeoCoordinates", ...SITE.geo },
    "areaServed": SITE.areaServed.map((name) => ({ "@type": "City", name })),
    "openingHoursSpecification": [{
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": SITE.openingHours.days,
      "opens": SITE.openingHours.opens,
      "closes": SITE.openingHours.closes,
    }],
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Inject SEO Schema */}
      <JsonLd data={contactSchema} />

      {/* 🟢 Page Header */}
      <section className="bg-green-700 py-16 md:py-20 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Contact 24 Pest Control — Pest Control in Mumbai
          </h1>
          <p className="text-lg text-green-100 max-w-2xl mx-auto mb-6">
            Our team of pest professionals is always ready to answer your pest-related questions. Reach out to us for a free quote or inspection.
          </p>
          <div className="flex items-center justify-center gap-2 text-green-100 font-medium">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Contact Us</span>
          </div>
        </div>
      </section>

      {/* 🟢 Main Contact Section */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          
          {/* 📍 Left Side: Contact Information (Takes 2 columns) */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-md font-semibold text-sm mb-4">
                <ShieldCheck size={18} /> Mon–Sat, 9 am – 9 pm
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Fill out the form and a 24 Pest Control team member will contact you shortly. Alternatively, you can reach us using the details below.
              </p>
            </div>

            <address className="not-italic space-y-6">
              {/* Address Card */}
              <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-green-300 transition-colors">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Head Office</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {SITE.address.streetAddress},<br />
                    {SITE.address.addressLocality} – {SITE.address.postalCode}<br />
                    {SITE.address.addressRegion}, {SITE.address.addressCountry}
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-green-300 transition-colors">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                  <PhoneCall size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Call Us</h3>
                  <a href={SITE.phoneHref} className="text-gray-600 text-sm hover:text-green-600 font-medium transition-colors">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-green-300 transition-colors">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Email Us</h3>
                  <a href={`mailto:${SITE.email}`} className="text-gray-600 text-sm hover:text-green-600 font-medium transition-colors break-all">
                    {SITE.email}
                  </a>
                </div>
              </div>

              {/* Business Hours Card */}
              <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-green-300 transition-colors">
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center flex-shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">Business Hours</h3>
                  <p className="text-gray-600 text-sm">
                    {SITE.openingHours.days[0]} – {SITE.openingHours.days[SITE.openingHours.days.length - 1]}: {SITE.openingHours.opens} – {SITE.openingHours.closes}
                  </p>
                </div>
              </div>
            </address>
          </div>

          {/* ✉️ Right Side: Contact Form (Takes 3 columns) */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 relative">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-500 mb-8">Our team will review your message and contact you about the next steps.</p>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 🟢 Full Width Google Map (Boosts Local SEO) */}
      <section className="w-full h-[400px] md:h-[500px] bg-gray-200 relative">
        <iframe 
          src={`https://maps.google.com/maps?q=${SITE.geo.latitude},${SITE.geo.longitude}&z=15&output=embed`}
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="24 Pest Control Location Map"
          className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
        ></iframe>
      </section>
      
      <PageFaqSection page="contact" path="/contact" />
    </div>
  );
}
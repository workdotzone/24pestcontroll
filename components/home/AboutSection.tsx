import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Leaf, Users, MapPin, Building2, Home, CheckCircle2 } from "lucide-react";

import { SERVICE_AREAS, areaPageFor } from "@/lib/legacy/engine";

/** Every area page, grouped by region (the city itself is this homepage, so it is left out). */
function areaGroups() {
  return Object.entries(SERVICE_AREAS)
    .filter(([region]) => region !== "City")
    .map(([region, keys]) => {
      const links = keys.map((key) => areaPageFor(key)).filter((a): a is NonNullable<typeof a> => Boolean(a) && a!.href !== "/");
      return { region, links: links.filter((a, i) => links.findIndex((b) => b.href === a.href) === i) };
    })
    .filter((g) => g.links.length);
}

export default function AboutSection() {
  const groups = areaGroups();
  return (
    <section className="w-full py-16 md:py-24 bg-gray-50" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* =========================================
            SEO HEADER SECTION
            ========================================= */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold text-sm mb-6">
            <ShieldCheck size={18} /> Pest control company in Mumbai
          </div>
          <h2 id="about-heading" className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            Why choose us for <span className="text-green-600">pest control in Mumbai</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            <strong>EcoFriendlyPests</strong> is a pest management company based in Dahisar (East), Mumbai, serving Mumbai, Thane, Navi Mumbai and Pune. 
            Our mission is clear and straightforward: to provide highly effective, hygienic pest control that uses government-approved (CIB&amp;RC) products as per label, with low-odour methods indoors that are safer for your family, pets and the environment.
          </p>
        </div>

        {/* =========================================
            4 PILLARS OF TRUST (Grid)
            ========================================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
              <Leaf size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Safer, Low-Odour Methods</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Gel baits and low-odour treatments chosen for homes with children and pets. Only government-approved products, used as per label.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Technicians</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Our verified, in-house team holds years of expertise, conducting thorough inspections before any treatment.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Guaranteed Results</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Complete eradication of cockroaches, termites, rodents, bed bugs, and mosquitoes with an iron-clad warranty.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 text-center hover:-translate-y-2 transition-transform duration-300 group">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
              <Building2 size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Affordable Pricing</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Top-quality pest control services at highly cost-effective and transparent prices without hidden charges.</p>
          </div>
        </div>

        {/* =========================================
            RESIDENTIAL PEST CONTROL (Image Left, Content Right)
            ========================================= */}
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-24">
          <div className="lg:w-1/2 w-full relative">
            <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image 
                src="/residentialpest.webp" 
                alt="Residential Pest Control Services in Mumbai" 
                fill
                                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 hidden md:flex">
              <div className="bg-green-100 p-3 rounded-full text-green-600"><Home size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Over 10,000+</p>
                <p className="font-bold text-gray-900">Homes Protected</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              Residential <span className="text-green-600">Pest Control</span>
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Your home is your sanctuary. We protect it against unwanted, disease-carrying pests. We apply various targeted chemicals, odorless sprays, and herbal gels depending on the pest type to ensure your family's absolute safety.
            </p>
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-2">
              {[
                "Cockroach Gel Treatment", 
                "Anti-Termite Protection", 
                "Rodent & Rat Removal", 
                "Bed Bugs Eradication", 
                "Mosquito Thermal Fogging", 
                "Wood Borer Injection"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================
            COMMERCIAL PEST CONTROL (Content Left, Image Right)
            ========================================= */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 mb-24">
          <div className="lg:w-1/2 w-full">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
              Commercial <span className="text-green-600">Pest Management</span>
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              We protect businesses across Mumbai and Maharashtra. A pest-free environment is crucial for commercial spaces to maintain brand reputation and pass strict health audits. We offer dedicated AMC packages for:
            </p>
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-2">
              {[
                "Hospitals & Clinics", 
                "Food Processing Units", 
                "Schools & Universities", 
                "Shopping Malls & PVRs", 
                "Government Offices", 
                "Hotels & Restaurants"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full relative">
            <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <Image 
                src="/commercialpest.webp" 
                alt="Commercial Pest Control AMC Packages" 
                fill
                                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
             {/* Floating Badge */}
             <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 hidden md:flex">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600"><Building2 size={24}/></div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Commercial</p>
                <p className="font-bold text-gray-900">AMC plans</p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            🌍 100% DYNAMIC Local SEO Section: Areas
            ========================================= */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 text-center max-w-6xl mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 text-green-600 rounded-full mb-6">
            <MapPin size={32} />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Pest Control in Mumbai: Areas We Serve</h2>
          <p className="text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto text-lg">
            Our technicians cover every part of Mumbai, from South Mumbai to the western and eastern suburbs, plus Thane, Navi Mumbai,
            Mira Road–Vasai–Virar and Pune. Pick your area for local details, or <Link href="/pest-control-service-areas" className="font-semibold text-green-700 underline">see all service areas</Link>.
          </p>
          <div className="grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => (
              <div key={group.region}>
                <h3 className="mb-3 text-base font-bold text-gray-900">Pest control in {group.region}</h3>
                <ul className="space-y-1.5">
                  {group.links.map((area) => (
                    <li key={area.href}>
                      <Link href={area.href} className="text-sm text-gray-600 transition-colors hover:text-green-700">
                        Pest control in {area.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
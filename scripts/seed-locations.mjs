import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Error: MONGODB_URI is not defined in .env.local");
  process.exit(1);
}

const LocationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    heading: { type: String, default: "Best Pest Control Services" },
    shortDescription: {
      type: String,
      default: "Professional and safe pest control services in your area.",
    },
    detailedContent: {
      type: String,
      default: "We provide 100% herbal treatments...",
    },
    metaTitle: { type: String },
    metaDescription: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Location =
  mongoose.models.Location || mongoose.model("Location", LocationSchema);

// 55+ Major Mumbai Areas grouped with local zone & property context for unique SEO
const MUMBAI_AREAS = [
  // South Mumbai
  { name: "Colaba", zone: "South Mumbai", propertyType: "heritage apartments, boutique hotels, and cafes" },
  { name: "Cuffe Parade", zone: "South Mumbai", propertyType: "high-rise residential towers and corporate offices" },
  { name: "Nariman Point", zone: "South Mumbai", propertyType: "commercial towers, banks, and corporate suites" },
  { name: "Churchgate", zone: "South Mumbai", propertyType: "offices, colleges, and classic residential buildings" },
  { name: "Marine Lines", zone: "South Mumbai", propertyType: "sea-facing flats, clinics, and commercial spaces" },
  { name: "Fort", zone: "South Mumbai", propertyType: "heritage offices, restaurants, and retail stores" },
  { name: "Malabar Hill", zone: "South Mumbai", propertyType: "luxury residences, bungalows, and housing societies" },
  { name: "Breach Candy", zone: "South Mumbai", propertyType: "premium apartments, hospitals, and clubs" },
  { name: "Worli", zone: "South Mumbai", propertyType: "luxury high-rises, corporate parks, and sea-facing flats" },
  { name: "Lower Parel", zone: "South Mumbai", propertyType: "IT parks, fine-dine restaurants, and gated complexes" },
  { name: "Prabhadevi", zone: "South Mumbai", propertyType: "residential societies, offices, and commercial hubs" },
  { name: "Byculla", zone: "South Mumbai", propertyType: "residential towers, warehouses, and retail markets" },

  // Central & Harbour Mumbai
  { name: "Dadar West", zone: "Central Mumbai", propertyType: "residential buildings, clinics, and coaching centres" },
  { name: "Dadar East", zone: "Central Mumbai", propertyType: "housing societies, schools, and local businesses" },
  { name: "Matunga", zone: "Central Mumbai", propertyType: "family apartments, eateries, and educational institutes" },
  { name: "Sion", zone: "Central Mumbai", propertyType: "residential colonies, hospitals, and commercial shops" },
  { name: "Wadala", zone: "Central Mumbai", propertyType: "modern townships, residential towers, and offices" },
  { name: "Parel", zone: "Central Mumbai", propertyType: "corporate offices, hospitals, and residential complexes" },
  { name: "Mahim", zone: "Central Mumbai", propertyType: "coastal apartments, bakeries, and commercial outlets" },
  { name: "Chembur", zone: "Harbour Suburbs", propertyType: "bungalows, gated societies, and restaurants" },
  { name: "Govandi", zone: "Harbour Suburbs", propertyType: "residential societies, clinics, and commercial units" },

  // Western Suburbs
  { name: "Bandra West", zone: "Western Suburbs", propertyType: "luxury apartments, cafes, salons, and boutiques" },
  { name: "Bandra East", zone: "Western Suburbs", propertyType: "BKC corporate offices, government buildings, and flats" },
  { name: "Khar West", zone: "Western Suburbs", propertyType: "premium flats, restaurants, and retail showrooms" },
  { name: "Santacruz West", zone: "Western Suburbs", propertyType: "residential societies, clinics, and boutiques" },
  { name: "Santacruz East", zone: "Western Suburbs", propertyType: "apartments, hotels, and airport-zone offices" },
  { name: "Vile Parle West", zone: "Western Suburbs", propertyType: "bungalows, colleges, and family apartments" },
  { name: "Vile Parle East", zone: "Western Suburbs", propertyType: "housing societies, offices, and food outlets" },
  { name: "Juhu", zone: "Western Suburbs", propertyType: "beachfront bungalows, luxury hotels, and apartments" },
  { name: "Andheri West", zone: "Western Suburbs", propertyType: "production houses, cafes, and high-rise societies" },
  { name: "Andheri East", zone: "Western Suburbs", propertyType: "MIDC offices, IT parks, hotels, and residential flats" },
  { name: "Jogeshwari West", zone: "Western Suburbs", propertyType: "residential complexes, shops, and commercial spaces" },
  { name: "Jogeshwari East", zone: "Western Suburbs", propertyType: "corporate parks, housing societies, and clinics" },
  { name: "Goregaon West", zone: "Western Suburbs", propertyType: "gated societies, malls, and family apartments" },
  { name: "Goregaon East", zone: "Western Suburbs", propertyType: "IT parks, film studios, and modern high-rises" },
  { name: "Malad West", zone: "Western Suburbs", propertyType: "IT hubs, malls, coastal flats, and restaurants" },
  { name: "Malad East", zone: "Western Suburbs", propertyType: "residential townships, schools, and local offices" },
  { name: "Kandivali West", zone: "Western Suburbs", propertyType: "housing societies, clinics, and retail markets" },
  { name: "Kandivali East", zone: "Western Suburbs", propertyType: "Thakur Village townships, apartments, and offices" },
  { name: "Borivali West", zone: "Western Suburbs", propertyType: "family societies, restaurants, and commercial hubs" },
  { name: "Borivali East", zone: "Western Suburbs", propertyType: "green-zone apartments, schools, and offices" },
  { name: "Dahisar West", zone: "Western Suburbs", propertyType: "residential societies, clinics, and local shops" },
  { name: "Dahisar East", zone: "Western Suburbs", propertyType: "apartments, commercial complexes, and schools" },

  // Eastern Suburbs
  { name: "Powai", zone: "Eastern Suburbs", propertyType: "luxury townships, tech offices, and lake-view flats" },
  { name: "Chandivali", zone: "Eastern Suburbs", propertyType: "modern residential complexes, studios, and offices" },
  { name: "Kurla West", zone: "Eastern Suburbs", propertyType: "commercial hubs, malls, and residential buildings" },
  { name: "Kurla East", zone: "Eastern Suburbs", propertyType: "housing societies, schools, and local businesses" },
  { name: "Ghatkopar West", zone: "Eastern Suburbs", propertyType: "apartments, malls, clinics, and offices" },
  { name: "Ghatkopar East", zone: "Eastern Suburbs", propertyType: "family societies, restaurants, and commercial spaces" },
  { name: "Vidyavihar", zone: "Eastern Suburbs", propertyType: "educational campuses, societies, and offices" },
  { name: "Vikhroli West", zone: "Eastern Suburbs", propertyType: "IT parks, industrial estates, and residential flats" },
  { name: "Vikhroli East", zone: "Eastern Suburbs", propertyType: "housing societies, clinics, and local shops" },
  { name: "Kanjurmarg", zone: "Eastern Suburbs", propertyType: "corporate parks, gated townships, and warehouses" },
  { name: "Bhandup West", zone: "Eastern Suburbs", propertyType: "residential complexes, malls, and industrial units" },
  { name: "Mulund West", zone: "Eastern Suburbs", propertyType: "premium societies, hospitals, and retail hubs" },
  { name: "Mulund East", zone: "Eastern Suburbs", propertyType: "family apartments, schools, and commercial outlets" },
];

function toSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildLocationDoc({ name, zone, propertyType }) {
  const slug = toSlug(name);

  return {
    name,
    slug,
    heading: `Best Pest Control in ${name}`,
    metaTitle: `Pest Control in ${name} | 24 Pest Control`,
    shortDescription: `Get 100% safe, odourless, and govt.-approved pest control services in ${name}, ${zone} for homes, societies, and offices.`,
    metaDescription: `Book trusted pest control in ${name}, Mumbai with 24 Pest Control. Odourless cockroach, termite, bed bug & rodent treatments for homes & offices.`,
    detailedContent: `
<h2>Professional Pest Control Services in ${name}, Mumbai</h2>
<p>Looking for reliable and odourless <strong>pest control in ${name}</strong>? <strong>24 Pest Control</strong> provides certified, inspection-led pest management across ${name} (${zone}), serving ${propertyType}. Mumbai's humid climate makes kitchens, wooden furniture, and drainage lines vulnerable to year-round infestations—our trained technicians eliminate pests at the source with safe, long-lasting treatments.</p>

<h3>Our Top Pest Control Treatments in ${name}</h3>
<ul>
  <li><strong>Cockroach Gel &amp; Herbal Control:</strong> 100% odourless gel baiting and herbal spray safe for kitchens, kids, and pets—no need to empty utensils.</li>
  <li><strong>Anti-Termite Treatment:</strong> Pre-construction and post-construction drill-fill-seal termite barriers to protect wooden furniture and walls.</li>
  <li><strong>Bed Bugs Eradication:</strong> Deep-penetration spray and follow-up treatment for mattresses, sofas, and bed frames.</li>
  <li><strong>Rodent &amp; Rat Control:</strong> Strategic bait stations, glue traps, and entry-point guidance for homes, restaurants, and offices.</li>
  <li><strong>Mosquito &amp; Wood Borer Control:</strong> Targeted fogging and wood-injection treatments tailored to ${name} properties.</li>
</ul>

<h3>Why Choose 24 Pest Control in ${name}?</h3>
<ul>
  <li><strong>Same-Day Local Dispatch:</strong> Dedicated technicians stationed across ${zone} for fast arrival in ${name}.</li>
  <li><strong>Govt.-Approved Chemicals:</strong> Eco-safe, low-toxicity formulations with clear pre- and post-treatment instructions.</li>
  <li><strong>Transparent Pricing &amp; AMC:</strong> Upfront written estimates for 1–4 BHK flats, housing societies, and commercial Annual Maintenance Contracts (AMC).</li>
</ul>

<p>Book a quick site inspection for <strong>pest control in ${name}</strong> today and enjoy a clean, hygienic, pest-free space.</p>
    `.trim(),
    isActive: true,
  };
}

async function seedLocations() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected! Seeding Mumbai locations...");

    const operations = MUMBAI_AREAS.map((area) => {
      const doc = buildLocationDoc(area);
      return {
        updateOne: {
          filter: { slug: doc.slug },
          update: { $set: doc },
          upsert: true,
        },
      };
    });

    const result = await Location.bulkWrite(operations);
    console.log(
      `Done! Inserted: ${result.upsertedCount}, Updated: ${result.modifiedCount}, Total Processed: ${MUMBAI_AREAS.length}`
    );
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
}

seedLocations();
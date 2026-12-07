import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Error: MONGODB_URI is not defined in .env");
  process.exit(1);
}

const FaqItemSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ServiceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    shortDescription: { type: String, required: true, trim: true },
    fullContent: { type: String, required: true },
    image: { type: String, required: true },
    imageAlt: { type: String, trim: true },
    metaTitle: { type: String, trim: true },
    metaDescription: { type: String, trim: true },
    h1: { type: String, trim: true },
    quickAnswer: { type: String, trim: true },
    keywords: { type: [String], default: undefined },
    faqs: { type: [FaqItemSchema], default: undefined },
    order: { type: Number, default: 100, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

if (mongoose.models.Service && !mongoose.models.Service.schema.path("quickAnswer")) {
  delete mongoose.models.Service;
}

const Service = mongoose.models.Service || mongoose.model("Service", ServiceSchema);

const SERVICES_DATA = [
  {
    title: "Cockroach Control",
    slug: "cockroach-control",
    category: "residential",
    method: "odourless gel baiting and herbal spray",
    target: "German and American cockroaches hiding in kitchen hinges, drains, and appliances",
    duration: "45–60 minutes",
    prep: "No need to empty kitchen cabinets or leave the house during gel treatment.",
    keywords: ["cockroach control in mumbai", "cockroach gel treatment", "kitchen pest control", "odourless cockroach control"],
  },
  {
    title: "Anti-Termite Treatment",
    slug: "termite-control",
    category: "residential",
    method: "drill-fill-seal chemical barrier and wood protection",
    target: "subterranean and drywood termites damaging wardrobes, door frames, and walls",
    duration: "2–3 hours",
    prep: "Clear items around affected skirting boards and wooden cabinets before inspection.",
    keywords: ["termite control in mumbai", "anti termite treatment", "white ant control", "termite treatment for home"],
  },
  {
    title: "Bed Bugs Control",
    slug: "bed-bug-control",
    category: "residential",
    method: "deep-penetration residual spray and follow-up treatment",
    target: "bed bugs and eggs hidden in mattress seams, bed frames, and sofa crevices",
    duration: "60–90 minutes",
    prep: "Wash bed linens in hot water and vacate the treated room for 3–4 hours.",
    keywords: ["bed bug control in mumbai", "bed bugs treatment", "khatmal control mumbai", "mattress bed bug removal"],
  },
  {
    title: "Rodent & Rat Control",
    slug: "rodent-control",
    category: "residential",
    method: "tamper-proof bait stations, glue traps, and entry-point sealing guidance",
    target: "rats and mice infesting false ceilings, utility ducts, kitchens, and parking areas",
    duration: "45–60 minutes",
    prep: "Keep food stored in sealed containers and clear clutter near suspected entry points.",
    keywords: ["rodent control in mumbai", "rat control service", "mouse removal mumbai", "rat trap service"],
  },
  {
    title: "Mosquito Control & Fogging",
    slug: "mosquito-control",
    category: "residential",
    method: "thermal fogging, cold ULV misting, and larvicide application",
    target: "Aedes and Anopheles mosquitoes breeding in balconies, gardens, and stagnant drains",
    duration: "30–60 minutes",
    prep: "Close windows during outdoor fogging and cover open water tanks or fish bowls.",
    keywords: ["mosquito control in mumbai", "mosquito fogging service", "dengue mosquito control", "society fogging mumbai"],
  },
  {
    title: "Wood Borer Treatment",
    slug: "wood-borer-control",
    category: "residential",
    method: "precision syringe wood-injection and surface oil-based barrier",
    target: "wood-boring beetle larvae causing fine wood powder in teakwood furniture and cabinets",
    duration: "60–90 minutes",
    prep: "Empty drawers and cupboards of the affected wooden furniture before treatment.",
    keywords: ["wood borer treatment in mumbai", "wood worm control", "furniture pest control", "wood powder treatment"],
  },
  {
    title: "General Pest Control",
    slug: "general-pest-control",
    category: "residential",
    method: "comprehensive odourless spray and gel combo",
    target: "cockroaches, black and red ants, spiders, and silverfish across all rooms",
    duration: "45–60 minutes",
    prep: "Cover exposed food and keep pets away from treated skirting until dry.",
    keywords: ["general pest control mumbai", "home pest control", "1 bhk 2 bhk pest control", "quarterly pest control"],
  },
  {
    title: "Commercial Pest Control",
    slug: "commercial-pest-control",
    category: "commercial",
    method: "audit-compliant Integrated Pest Management (IPM) and scheduled AMC",
    target: "cockroaches, rodents, flies, and stored-product pests in commercial premises",
    duration: "60–120 minutes (after-hours available)",
    prep: "Share facility layout and audit compliance requirements during site inspection.",
    keywords: ["commercial pest control mumbai", "office pest control", "commercial pest control amc", "ipm pest management"],
  },
  {
    title: "Ant Control Service",
    slug: "ant-control",
    category: "residential",
    method: "targeted ant gel baiting and perimeter barrier spray",
    target: "sugar ants, pharaoh ants, and black ants trailing in kitchens and balconies",
    duration: "30–45 minutes",
    prep: "Avoid wiping gel bait spots so worker ants carry the bait back to the colony.",
    keywords: ["ant control in mumbai", "red ant treatment", "black ant pest control", "kitchen ant removal"],
  },
  {
    title: "Lizard Control Service",
    slug: "lizard-control",
    category: "residential",
    method: "herbal repellent spray and insect-source reduction",
    target: "house geckos and wall lizards around tube lights, windows, and balconies",
    duration: "30–45 minutes",
    prep: "Switch off wall lights during application and ventilate rooms for 30 minutes.",
    keywords: ["lizard control in mumbai", "lizard repellent treatment", "house lizard removal", "gecko pest control"],
  },
  {
    title: "Spider Control Service",
    slug: "spider-control",
    category: "residential",
    method: "cobweb removal and residual crack-and-crevice spray",
    target: "house spiders nesting in ceiling corners, loft storage, and window frames",
    duration: "45 minutes",
    prep: "Provide clear access to loft areas, balconies, and high ceiling corners.",
    keywords: ["spider control in mumbai", "spider web removal", "home spider treatment", "loft pest control"],
  },
  {
    title: "Flies & Housefly Control",
    slug: "fly-control",
    category: "commercial",
    method: "residual baiting, larvicide drain treatment, and UV fly-catcher guidance",
    target: "houseflies and blowflies in restaurants, societies, and waste zones",
    duration: "45–60 minutes",
    prep: "Ensure garbage bins are covered and food prep surfaces are cleared.",
    keywords: ["fly control in mumbai", "housefly pest control", "restaurant fly control", "commercial fly management"],
  },
  {
    title: "Silverfish Control",
    slug: "silverfish-control",
    category: "residential",
    method: "moisture-zone crack treatment and odourless residual spray",
    target: "silverfish damaging books, paper files, wallpaper, and stored clothing",
    duration: "45 minutes",
    prep: "Empty affected bookshelves and damp storage cabinets prior to spraying.",
    keywords: ["silverfish control in mumbai", "book pest control", "wardrobe silverfish treatment", "damp area pest control"],
  },
  {
    title: "Tick & Flea Control",
    slug: "tick-and-flea-control",
    category: "residential",
    method: "pet-safe residual floor, carpet, and upholstery treatment",
    target: "dog ticks and fleas hiding in rugs, pet bedding, and wall skirting",
    duration: "60 minutes",
    prep: "Vacuum carpets thoroughly and keep pets out of treated rooms until completely dry.",
    keywords: ["tick control in mumbai", "flea pest control", "pet safe tick treatment", "dog tick home removal"],
  },
  {
    title: "Pigeon & Bird Netting",
    slug: "bird-netting-control",
    category: "residential",
    method: "UV-stabilized HDPE anti-bird nets and stainless-steel bird spikes",
    target: "pigeons roosting and nesting on balconies, AC units, and building ducts",
    duration: "1–3 hours",
    prep: "Clear balcony ledges and AC outdoor unit areas for safe net installation.",
    keywords: ["pigeon net in mumbai", "bird netting service", "balcony pigeon control", "anti bird spikes mumbai"],
  },
  {
    title: "Beehive & Wasp Removal",
    slug: "beehive-wasp-removal",
    category: "residential",
    method: "protective gear extraction and safe hive removal",
    target: "honeybee hives and paper wasp nests on balconies, ledges, and windows",
    duration: "45–90 minutes",
    prep: "Keep all balcony doors and windows shut and stay indoors during removal.",
    keywords: ["beehive removal mumbai", "honeybee nest removal", "wasp control service", "safe bee removal"],
  },
  {
    title: "Pre-Construction Anti-Termite",
    slug: "pre-construction-termite-treatment",
    category: "commercial",
    method: "IS-6313 compliant soil drenching and foundation chemical barrier",
    target: "subterranean termite colonies before flooring and woodwork installation",
    duration: "Stage-wise during construction",
    prep: "Schedule treatment at foundation, plinth filling, and pre-flooring stages.",
    keywords: ["pre construction anti termite mumbai", "soil termite treatment", "building termite proofing", "is 6313 termite control"],
  },
  {
    title: "Post-Construction Anti-Termite",
    slug: "post-construction-termite-treatment",
    category: "residential",
    method: "perimeter wall drilling, termiticide injection, and white-cement sealing",
    target: "active termite infestations in occupied flats, villas, and offices",
    duration: "2–4 hours",
    prep: "Move furniture 2 feet away from walls for clean skirting-level drilling.",
    keywords: ["post construction termite treatment", "home termite drilling", "existing building termite control", "termite warranty mumbai"],
  },
  {
    title: "Herbal & Organic Pest Control",
    slug: "herbal-pest-control",
    category: "residential",
    method: "botanical-extract gel and low-toxicity herbal formulations",
    target: "cockroaches, ants, and crawling insects in homes with infants or seniors",
    duration: "45 minutes",
    prep: "Minimal preparation required; safe for immediate occupancy in most cases.",
    keywords: ["herbal pest control mumbai", "organic pest control", "eco friendly pest control", "child safe pest control"],
  },
  {
    title: "Housing Society Pest Control",
    slug: "housing-society-pest-control",
    category: "commercial",
    method: "scheduled common-area spraying, drainage baiting, and fogging",
    target: "mosquitoes, rodents, and cockroaches in lobbies, basements, and gardens",
    duration: "2–4 hours per society visit",
    prep: "Notify society residents in advance for parking and garden fogging schedules.",
    keywords: ["housing society pest control mumbai", "society fogging amc", "building common area pest control", "residential complex pest control"],
  },
  {
    title: "Restaurant & Kitchen Pest Control",
    slug: "restaurant-pest-control",
    category: "commercial",
    method: "FSSAI-aligned food-safe gel baiting, fly control, and rodent monitoring",
    target: "cockroaches, rats, and flies in commercial kitchens, pantries, and dining halls",
    duration: "60–90 minutes (night slots available)",
    prep: "Cover all raw ingredients and clean grease traps before scheduled service.",
    keywords: ["restaurant pest control mumbai", "cloud kitchen pest control", "fssai pest control", "commercial kitchen pest control"],
  },
  {
    title: "Hotel & Hospitality Pest Control",
    slug: "hotel-pest-control",
    category: "commercial",
    method: "discreet room-by-room bed bug, cockroach, and rodent IPM programs",
    target: "bed bugs, cockroaches, flies, and rodents in guest rooms and banquet halls",
    duration: "Scheduled shift-wise",
    prep: "Coordinate vacant room blocks and kitchen off-hours with our team.",
    keywords: ["hotel pest control mumbai", "hospitality pest management", "resort pest control amc", "discreet hotel pest control"],
  },
  {
    title: "Office & Corporate Pest Control",
    slug: "office-pest-control",
    category: "commercial",
    method: "odourless weekend/after-hours workstation, pantry, and server-room treatment",
    target: "cockroaches, ants, and rodents threatening IT cables and office pantries",
    duration: "60–120 minutes",
    prep: "Schedule weekend or post-shift access for uninterrupted office operations.",
    keywords: ["office pest control mumbai", "corporate pest control amc", "it park pest control", "workplace pest management"],
  },
  {
    title: "Hospital & Clinic Pest Control",
    slug: "hospital-pest-control",
    category: "commercial",
    method: "zero-odour, clinical-grade gel and non-aerosol targeted treatments",
    target: "cockroaches, ants, and rodents in wards, labs, pharmacies, and canteens",
    duration: "60–120 minutes",
    prep: "Follow sterile-zone scheduling coordinated with hospital facility staff.",
    keywords: ["hospital pest control mumbai", "clinic pest control", "healthcare pest management", "odourless hospital pest control"],
  },
  {
    title: "Warehouse & Godown Pest Control",
    slug: "warehouse-pest-control",
    category: "commercial",
    method: "perimeter rodent baiting, pallet inspection, and stored-pest spraying",
    target: "rodents, beetles, weevils, and termites damaging stored inventory and cartons",
    duration: "2–4 hours",
    prep: "Keep perimeter inspection aisles clear for bait station installation.",
    keywords: ["warehouse pest control mumbai", "godown pest control", "logistics pest management", "industrial rodent control"],
  },
  {
    title: "School & College Pest Control",
    slug: "school-pest-control",
    category: "commercial",
    method: "child-safe weekend spraying, canteen gel treatment, and ground fogging",
    target: "mosquitoes, cockroaches, ants, and termites in classrooms and cafeterias",
    duration: "2–3 hours (weekends/holidays)",
    prep: "Book during weekends or school holidays for complete ventilation before classes.",
    keywords: ["school pest control mumbai", "college pest control", "campus mosquito fogging", "child safe school pest control"],
  },
  {
    title: "Sofa & Mattress Pest Treatment",
    slug: "mattress-sofa-pest-treatment",
    category: "residential",
    method: "targeted upholstery sanitization and anti-bug/dust-mite treatment",
    target: "bed bugs, dust mites, and hidden insects in fabric sofas, cushions, and beds",
    duration: "45–60 minutes",
    prep: "Remove loose covers and allow 2–3 hours of drying before use.",
    keywords: ["mattress pest control mumbai", "sofa bed bug treatment", "upholstery pest removal", "dust mite treatment"],
  },
  {
    title: "Drain & Fruit Fly Control",
    slug: "drain-fly-control",
    category: "residential",
    method: "bio-enzymatic drain gel and breeding-source larvicide treatment",
    target: "small drain flies and fruit flies breeding in bathroom traps and kitchen sinks",
    duration: "30–45 minutes",
    prep: "Avoid pouring boiling water or bleach down treated drains for 24 hours.",
    keywords: ["drain fly control mumbai", "bathroom fly treatment", "fruit fly pest control", "sink fly removal"],
  },
  {
    title: "Stored Product Pest Control",
    slug: "stored-product-pest-control",
    category: "commercial",
    method: "pheromone monitoring, crack spraying, and inventory-safe treatments",
    target: "weevils, flour beetles, and moths infesting grains, spices, and dry goods",
    duration: "60–90 minutes",
    prep: "Segregate visibly infested stock before treatment begins.",
    keywords: ["stored product pest control", "weevil control mumbai", "grain pest control", "pantry moth treatment"],
  },
  {
    title: "Pest Control AMC (Annual Contract)",
    slug: "pest-control-amc",
    category: "commercial",
    method: "scheduled monthly, bi-monthly, or quarterly preventive pest management",
    target: "year-round protection against cockroaches, rodents, termites, and mosquitoes",
    duration: "Customized annual schedule",
    prep: "Book an initial site audit to customize visit frequency and service coverage.",
    keywords: ["pest control amc mumbai", "annual pest control contract", "home pest control amc", "commercial amc pest control"],
  },
];

function buildServiceDoc(item, index) {
  const isCommercial = item.category === "commercial";
  const image = isCommercial ? "/commercialpest.webp" : "/residentialpest.webp";

  return {
    title: item.title,
    slug: item.slug,
    shortDescription: `Professional ${item.title.toLowerCase()} in Mumbai using ${item.method}. Safe, odourless, and inspection-backed protection for homes and businesses.`,
    image,
    imageAlt: `${item.title} service in Mumbai by 24 Pest Control`,
    metaTitle: `${item.title} in Mumbai | 24 Pest Control`,
    metaDescription: `Book certified ${item.title.toLowerCase()} in Mumbai with 24 Pest Control. Odourless, govt.-approved ${item.method} with transparent pricing & warranty.`,
    h1: `Best ${item.title} in Mumbai`,
    quickAnswer: `24 Pest Control provides certified ${item.title.toLowerCase()} in Mumbai using ${item.method} to eliminate ${item.target}. Most treatments take ${item.duration}, use govt.-approved low-toxicity formulations, and include clear preparation, aftercare, and service warranty terms.`,
    keywords: item.keywords,
    order: index + 1,
    isActive: true,
    fullContent: `
## Professional ${item.title} in Mumbai

Dealing with ${item.target}? **24 Pest Control** offers reliable, inspection-led **${item.title.toLowerCase()} in Mumbai, Thane, Navi Mumbai, and Pune**. Our trained technicians identify the root breeding zones and apply **${item.method}** for long-lasting elimination without disrupting your daily routine.

### How Our ${item.title} Works

1. **Detailed Site Inspection:** We check affected rooms, hidden crevices, drainage lines, and entry points to assess infestation severity.
2. **Targeted Application:** Our technicians apply govt.-approved **${item.method}** focused directly on nesting and movement zones.
3. **Preventive Guidance & Aftercare:** You receive practical hygiene, sealing, and follow-up instructions to prevent re-infestation.

### Key Benefits of Choosing 24 Pest Control

- **Govt.-Approved Formulations:** Safe, low-odour treatments designed for families, workplaces, and commercial spaces.
- **Fast Local Dispatch:** Same-day and scheduled appointments across South Mumbai, Western Suburbs, Eastern Suburbs, Thane, and Navi Mumbai.
- **Transparent Written Estimates:** Clear upfront pricing with no hidden charges—available as one-time visits or Annual Maintenance Contracts (AMC).
- **Typical Treatment Time:** Completed in approximately **${item.duration}**.

### Preparation Before Treatment

${item.prep} Ask our technician during booking for any property-specific preparation or re-entry timelines.
    `.trim(),
    faqs: [
      {
        question: `How long does ${item.title.toLowerCase()} take in Mumbai?`,
        answer: `Most ${item.title.toLowerCase()} appointments take around ${item.duration}, depending on the property size and severity of infestation.`,
      },
      {
        question: `Is ${item.title.toLowerCase()} safe for children and pets?`,
        answer: `Yes, we use govt.-approved, low-toxicity formulations. Our technician will share exact safety and re-entry guidelines before starting the service.`,
      },
      {
        question: `What preparation is required before ${item.title.toLowerCase()}?`,
        answer: item.prep,
      },
    ],
  };
}

async function seedServices() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected! Seeding 30 SEO-optimized services...");

    const operations = SERVICES_DATA.map((item, idx) => {
      const doc = buildServiceDoc(item, idx);
      return {
        updateOne: {
          filter: { slug: doc.slug },
          update: { $set: doc },
          upsert: true,
        },
      };
    });

    const result = await Service.bulkWrite(operations);
    console.log(
      `Done! Inserted: ${result.upsertedCount}, Updated: ${result.modifiedCount}, Total Processed: ${SERVICES_DATA.length}`
    );
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
}

seedServices();
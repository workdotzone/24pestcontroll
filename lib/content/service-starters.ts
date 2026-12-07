import { buildFaqList } from "./generic";
import type { FaqItem, ServiceContent } from "./types";
import { truncate } from "@/lib/site";

type ServiceStarter = {
  slug: string;
  title: string;
  pest: string;
  shortDescription: string;
  hotspots: string;
  signs: string[];
  preparation: string;
  prevention: string;
  related: string[];
};

const SERVICE_IMAGE = "/services/service-placeholder.svg";

const STARTERS: ServiceStarter[] = [
  {
    slug: "pest-control",
    title: "General Pest Control",
    pest: "common household pests",
    shortDescription: "A property assessment and pest-control plan for common activity in homes and workplaces, based on the pest and conditions found.",
    hotspots: "kitchens, bathrooms, storage areas, entry gaps and places with moisture or food",
    signs: ["repeated pest sightings", "droppings or shed skins", "damage to stored food or materials"],
    preparation: "Note where and when pests appear, clear access to those areas, and store exposed food before the visit.",
    prevention: "Keep food sealed, manage waste and moisture, and close gaps that allow pests to enter.",
    related: ["cockroach-control", "rodent-control", "ant-control"],
  },
  {
    slug: "home-pest-control",
    title: "Residential Pest Control",
    pest: "household pests",
    shortDescription: "Residential pest-control planning for apartments and houses, tailored to the pest activity, rooms affected and household needs.",
    hotspots: "kitchens, bathrooms, balconies, utility areas and shared-wall or pipe openings",
    signs: ["activity in more than one room", "pests appearing near food or water", "recurring sightings after routine cleaning"],
    preparation: "Share which rooms are affected and mention children, pets, food-preparation areas or other access needs.",
    prevention: "Store food securely, fix leaks, reduce clutter and check window, door and pipe gaps.",
    related: ["cockroach-control", "bed-bugs-control", "mosquito-control"],
  },
  {
    slug: "commercial-pest-control",
    title: "Commercial Pest Control",
    pest: "pests in commercial premises",
    shortDescription: "Pest-control planning for shops, offices, food premises and other workplaces, with the approach matched to site use and access.",
    hotspots: "receiving areas, storage, waste points, kitchens, service ducts and water sources",
    signs: ["pest sightings during operating hours", "droppings or gnaw marks near stock", "activity around waste or delivery areas"],
    preparation: "Identify operating hours, sensitive areas, food-handling zones and any site access or safety requirements.",
    prevention: "Keep waste covered, rotate and inspect stock, repair leaks and seal suitable entry points.",
    related: ["rodent-control", "cockroach-control", "ant-control"],
  },
  {
    slug: "ant-control",
    title: "Ant Control",
    pest: "ants",
    shortDescription: "Ant-control assessment that traces visible trails and likely entry or nesting points before a suitable property treatment is planned.",
    hotspots: "food cupboards, counters, window frames, wall cracks and damp areas",
    signs: ["lines of ants moving to food or water", "small soil or debris piles near cracks", "ants returning along the same route"],
    preparation: "Store food in closed containers and note where trails begin and where ants are most active.",
    prevention: "Clean food spills promptly, seal food, manage moisture and close accessible cracks.",
    related: ["cockroach-control", "general-pest-control", "commercial-pest-control"],
  },
  {
    slug: "fly-pest-control",
    title: "Fly Control",
    pest: "flies",
    shortDescription: "Fly-control planning that looks for likely breeding sources, entry routes and resting areas around the property.",
    hotspots: "bins, drains, food-preparation areas, windows and doorways",
    signs: ["persistent flies indoors", "activity around bins or drains", "maggots near waste or decaying organic matter"],
    preparation: "Keep food covered and tell the technician where flies gather and how the nearby waste and drains are managed.",
    prevention: "Use covered bins, clean drains, remove standing organic waste and fit or repair suitable screens.",
    related: ["mosquito-control", "cockroach-control", "commercial-pest-control"],
  },
  {
    slug: "dog-ticks-control",
    title: "Tick Control for Homes with Pets",
    pest: "ticks around the home",
    shortDescription: "Property-focused tick assessment for indoor areas and outdoor pet spaces; this service does not replace veterinary care for animals.",
    hotspots: "pet resting areas, rugs, cracks, shaded outdoor edges and places where animals spend time",
    signs: ["ticks found on floors or furnishings", "small ticks near pet bedding", "recurring activity around shaded outdoor areas"],
    preparation: "Keep pets away from the inspection area and ask a veterinarian about any ticks found on an animal.",
    prevention: "Wash pet bedding as directed, vacuum suitable surfaces and keep outdoor vegetation managed.",
    related: ["flea-control", "bed-bugs-control", "general-pest-control"],
  },
  {
    slug: "spider-pest-control",
    title: "Spider Control",
    pest: "spiders",
    shortDescription: "A spider-control assessment focused on web locations, sheltered areas and the insects or gaps that may be attracting spiders.",
    hotspots: "corners, storerooms, ceilings, window frames and undisturbed spaces",
    signs: ["repeated webs in the same areas", "spiders in stored items or corners", "insects gathering near lights or openings"],
    preparation: "Point out recurring web locations and move stored items only if it is safe to do so.",
    prevention: "Reduce clutter, remove webs during routine cleaning and close gaps around windows and doors.",
    related: ["ant-control", "lizard-pest-control", "general-pest-control"],
  },
  {
    slug: "lizard-pest-control",
    title: "Lizard Prevention and Control",
    pest: "lizards inside the property",
    shortDescription: "Practical advice and property assessment for lizards, focusing on entry points, insect activity and suitable exclusion options.",
    hotspots: "walls near lights, window openings, balconies and areas with insects",
    signs: ["lizards appearing repeatedly indoors", "droppings on ledges or floors", "insects gathering near entry points"],
    preparation: "Note the rooms and times where lizards appear and avoid handling or cornering them.",
    prevention: "Repair screens, close suitable gaps and reduce insects and clutter around entry areas.",
    related: ["spider-pest-control", "fly-pest-control", "general-pest-control"],
  },
  {
    slug: "honey-bee-control",
    title: "Honey Bee Hive Assessment",
    pest: "honey bees around a hive",
    shortDescription: "A careful assessment of bee activity and hive location to determine appropriate next steps; avoid disturbing an active hive.",
    hotspots: "roof edges, wall cavities, tree branches, balconies and other sheltered openings",
    signs: ["steady bee traffic to one opening", "a visible cluster or hive", "increased bee activity near an entrance"],
    preparation: "Keep people and pets away from the flight path and do not spray, block or disturb the hive.",
    prevention: "Arrange a prompt assessment for recurring activity and keep potential nesting openings maintained.",
    related: ["wildlife-control", "bird-proofing-control", "general-pest-control"],
  },
  {
    slug: "herbal-pest-control",
    title: "Botanical Pest-Control Options",
    pest: "pests requiring a lower-impact treatment discussion",
    shortDescription: "A consultation about botanical pest-control options, their suitability for the site and the preparation required.",
    hotspots: "the affected rooms, food or water sources, entry points and areas used by children or pets",
    signs: ["recurring pest activity", "activity near stored food or water", "concerns about treatment methods or site sensitivities"],
    preparation: "Describe the pest concern and any sensitivities, occupants or site rules that should be considered.",
    prevention: "Reduce access to food, water and shelter, and address entry points identified during assessment.",
    related: ["general-pest-control", "home-pest-control", "commercial-pest-control"],
  },
  {
    slug: "wildlife-control",
    title: "Wildlife Entry Assessment",
    pest: "wildlife entering or nesting near a building",
    shortDescription: "An assessment of animal entry points and property conditions, with suitable exclusion or referral options discussed.",
    hotspots: "roof spaces, vents, eaves, balconies, service openings and sheltered ledges",
    signs: ["scratching or movement sounds", "droppings near an opening", "damaged screens or disturbed nesting material"],
    preparation: "Keep a safe distance, note the location and time of activity, and do not block an occupied opening.",
    prevention: "Maintain screens and vents and seek advice before sealing any opening that may contain an animal.",
    related: ["honey-bee-control", "bird-proofing-control", "rodent-control"],
  },
  {
    slug: "bird-proofing-control",
    title: "Bird Proofing and Pigeon Netting",
    pest: "birds roosting on buildings",
    shortDescription: "A building assessment for bird activity and suitable exclusion options, such as netting where appropriate for the site.",
    hotspots: "balconies, ledges, rooftops, service ducts and sheltered building recesses",
    signs: ["regular roosting or nesting", "droppings on ledges and walkways", "nesting material blocking a suitable opening"],
    preparation: "Share access requirements and point out nesting or roosting areas; do not disturb active nests.",
    prevention: "Maintain approved screens and barriers and keep ledges and waste areas clear where safe and permitted.",
    related: ["wildlife-control", "honey-bee-control", "commercial-pest-control"],
  },
  {
    slug: "flea-control",
    title: "Flea Control for Homes",
    pest: "fleas in the home",
    shortDescription: "A property assessment for flea activity in carpets, furnishings and pet areas; animal treatment should be discussed with a veterinarian.",
    hotspots: "pet bedding, rugs, upholstered furniture and shaded resting areas",
    signs: ["small jumping insects", "itchy bites after time near carpets or pet areas", "flea dirt on bedding or furnishings"],
    preparation: "Ask a veterinarian about pets, wash suitable bedding as directed and vacuum the areas identified for assessment.",
    prevention: "Maintain pet-area cleaning, vacuum suitable surfaces and follow veterinary advice for animals.",
    related: ["dog-ticks-control", "bed-bugs-control", "general-pest-control"],
  },
  {
    slug: "silverfish-control",
    title: "Silverfish Control",
    pest: "silverfish",
    shortDescription: "Silverfish assessment and control planning for damp, quiet areas where these insects can feed and shelter.",
    hotspots: "bathrooms, cupboards, book storage, paper goods and damp corners",
    signs: ["small silvery insects", "irregular holes or scraping on paper and fabric", "activity in humid storage areas"],
    preparation: "Identify affected books, papers or stored items and clear safe access to damp or enclosed areas.",
    prevention: "Reduce excess moisture, improve ventilation and store paper goods in dry, closed containers.",
    related: ["pantry-pest-control", "termite-control", "general-pest-control"],
  },
  {
    slug: "pantry-pest-control",
    title: "Pantry Pest Control",
    pest: "pantry pests in stored food",
    shortDescription: "An assessment for insects in stored dry foods, with guidance on identifying affected items and protecting pantry storage.",
    hotspots: "grain and flour containers, dry-food cupboards, storage bins and nearby shelves",
    signs: ["small insects in dry food", "webbing or larvae in packages", "damaged or clumped stored products"],
    preparation: "Keep suspicious packages separate, note the affected products and clear the cupboard for inspection.",
    prevention: "Store dry foods in sealed containers, check packages when buying and clean crumbs from shelves.",
    related: ["cockroach-control", "silverfish-control", "general-pest-control"],
  },
];

function specificFaqs(service: ServiceStarter): FaqItem[] {
  return [
    {
      question: `What signs can indicate ${service.pest} activity?`,
      answer: `Possible signs include ${service.signs.join("; ")}. These clues are not always conclusive, so identifying the pest and affected area is a useful first step.`,
    },
    {
      question: `Where should I check for ${service.pest}?`,
      answer: `Start with ${service.hotspots}. Note repeated activity and nearby food, water, shelter or entry points to help assess the source.`,
    },
    {
      question: `How should I prepare for ${service.title}?`,
      answer: service.preparation,
    },
    {
      question: `Is ${service.title.toLowerCase()} safe for children and pets?`,
      answer: "Safety depends on the method, product and site. Ask for the preparation, application and re-entry instructions before work begins, and keep children and pets away as directed.",
    },
    {
      question: `How can I reduce ${service.pest} activity?`,
      answer: `${service.prevention} An assessment can help identify which steps are relevant to the property.`,
    },
  ];
}

function makeServiceContent(service: ServiceStarter): ServiceContent {
  const serviceName = service.title.toLowerCase();
  const quickAnswer = `24 Pest Control's ${service.title} service begins with an assessment of the pest activity, affected areas and conditions at the property. The suitable approach depends on the species and site. Before work starts, the technician should explain preparation and safety directions; afterward, address access to food, water, shelter and entry points.`;
  const specificFaqList = specificFaqs(service);

  return {
    slug: service.slug,
    title: service.title,
    h1: `${service.title} in Mumbai`,
    metaTitle: truncate(`${service.title} in Mumbai | 24 Pest Control`, 60),
    metaDescription: truncate(`${service.shortDescription} Learn what to look for, how to prepare and practical prevention steps from 24 Pest Control.`, 158),
    shortDescription: service.shortDescription,
    quickAnswer,
    image: SERVICE_IMAGE,
    imageAlt: `Replaceable service-photo placeholder for ${service.title}`,
    keywords: [
      `${serviceName} Mumbai`,
      `${service.pest.toLowerCase()} service`,
      `${serviceName} near me`,
    ],
    pest: service.pest,
    facts: [
      { label: "Assessment", value: "Scope confirmed for the property" },
      { label: "Approach", value: "Depends on the pest and site conditions" },
      { label: "Preparation", value: "Instructions shared before service" },
      { label: "Follow-up", value: "As advised for the selected plan" },
    ],
    signs: service.signs,
    sections: [
      {
        heading: `What signs can point to ${service.pest} activity?`,
        body: `Look for ${service.signs.join("; ")}. These clues can have more than one cause, so identifying the pest and checking the affected area helps determine the next step.`,
      },
      {
        heading: `How is ${service.title.toLowerCase()} planned?`,
        body: `The approach depends on the pest, activity, property and site requirements. An assessment reviews ${service.hotspots}. The service provider should explain the proposed method, preparation, safety directions and any follow-up before work begins.`,
      },
      {
        heading: `How should I prepare for ${service.title.toLowerCase()}?`,
        body: service.preparation,
      },
      {
        heading: `How can I reduce future ${service.pest} activity?`,
        body: service.prevention,
      },
    ],
    process: [
      { name: "Assess", text: `Review the activity, affected areas and conditions around ${service.hotspots}.` },
      { name: "Plan", text: "Discuss suitable options, site requirements, preparation and safety directions." },
      { name: "Provide service", text: "Use the agreed approach according to the product directions and site conditions." },
      { name: "Review", text: "Follow the aftercare advice and report recurring activity for further assessment." },
    ],
    preparation: [service.preparation],
    aftercare: [
      "Follow the aftercare and re-entry directions given for the selected method.",
      "Do not move treated items or clean treated areas until advised.",
      "Contact the service provider if activity continues or you have a safety concern.",
    ],
    prevention: [service.prevention],
    faqs: buildFaqList([specificFaqList], 12),
    related: service.related,
  };
}

export const STARTER_SERVICE_CONTENT: ServiceContent[] = STARTERS.map(makeServiceContent);

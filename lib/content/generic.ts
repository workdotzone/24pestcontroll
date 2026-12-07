import type { FaqItem, ServiceContent } from "./types";
import { truncate } from "@/lib/site";

/** General FAQs used on the homepage when the database has none, and to pad service FAQs to 12. */
export const GENERAL_FAQS: FaqItem[] = [
  { question: "How do I choose the right pest-control service?", answer: "Start by identifying the pest, where it appears and how often you see activity. Share those details with the service provider so the property and next steps can be assessed." },
  { question: "What happens during a pest-control assessment?", answer: "The assessment reviews the reported pest, affected areas and conditions such as food, moisture, shelter or entry points. The provider should explain suitable options and any preparation before work begins." },
  { question: "Does every pest need the same treatment?", answer: "No. The suitable approach depends on the pest species, activity, property and site requirements. Ask what method is proposed and what directions apply to your situation." },
  { question: "What should I share before booking?", answer: "Describe where and when you have noticed activity, any previous treatments, the type of property and relevant access or safety needs, including children, pets and food-handling areas." },
  { question: "How should I prepare for a pest-control service?", answer: "Preparation depends on the method and affected areas. Follow the specific instructions provided, including how to handle food, furniture, pets and access to rooms." },
  { question: "Do children or pets need to leave during treatment?", answer: "It depends on the method and product. Ask for the exact application and re-entry instructions, and keep children and pets away from treated areas as directed." },
  { question: "How long does a pest-control service take?", answer: "Service time varies with the pest, property size, activity and selected approach. Confirm the expected duration with the provider before the visit." },
  { question: "When should I expect to see a change in pest activity?", answer: "Timing varies by pest, site conditions and method. Follow the aftercare guidance and contact the provider if activity continues or you are unsure what to expect." },
  { question: "Can I clean treated areas after service?", answer: "Follow the cleaning instructions for the method used. Cleaning too soon may affect some treatments, while other areas may need routine cleaning for hygiene." },
  { question: "How can I help prevent pests from returning?", answer: "Store food securely, manage waste and moisture, reduce clutter and close suitable entry gaps. The most useful steps depend on the pest and property." },
  { question: "Do you provide pest-control services for homes and businesses?", answer: "The service catalog includes residential and commercial options. Share your property type and requirements so availability and the appropriate service can be confirmed." },
  { question: "How can I ask about a pest-control service?", answer: "Use the contact form on the website and include your location, the pest concern and a preferred way to respond. The team can then confirm the next step." },
];

function serviceNoun(title: string) {
  return title.replace(/\s*(pest\s*)?(control|treatment|removal|services?)\s*$/i, "").trim() || title;
}

/** Service-specific FAQ templates used for admin-created services that have no curated content. */
function genericServiceFaqs(title: string): FaqItem[] {
  const noun = serviceNoun(title);
  const lower = title.toLowerCase();
  return [
    { question: `How long does ${lower} take?`, answer: `Most ${lower} visits take 1–3 hours depending on property size and infestation level. Your technician confirms the time after inspection.` },
    { question: `Do I need to leave home during ${lower}?`, answer: `It depends on the method. Gel and bait treatments need no vacating, while spray treatments need you to keep out of treated rooms for a few hours. We tell you before we start.` },
    { question: `Is ${lower} safe for children and pets?`, answer: `Yes, when instructions are followed. We use registered products, place them in targeted areas, and advise how long children and pets should stay away from treated areas.` },
    { question: `How many visits are needed for ${noun.toLowerCase()}?`, answer: `Light problems may need one visit plus a follow-up. Heavier infestations or commercial sites usually need two or more visits or an annual plan.` },
    { question: `How much does ${lower} cost in Mumbai?`, answer: `Cost depends on the size of the property, the level of infestation and the plan you choose. We give a fixed written quote after a free inspection.` },
    { question: `Do you offer a warranty on ${lower}?`, answer: `Yes. The service period depends on the plan and is written on your service report. If the problem returns within that period, we re-treat at no extra cost.` },
  ];
}

/** Turn plain admin text into a single section so pages without curated content still read well. */
export function buildGenericContent(input: {
  slug: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt?: string;
}): ServiceContent {
  const { slug, title, shortDescription, image } = input;
  const noun = serviceNoun(title);
  return {
    slug,
    title,
    h1: `${title} in Mumbai`,
    metaTitle: truncate(`${title} in Mumbai | Safe & Odourless`, 60),
    metaDescription: truncate(`${shortDescription} Serving Mumbai, Thane & Navi Mumbai. Free inspection.`, 158),
    shortDescription,
    quickAnswer: truncate(shortDescription, 320),
    image,
    imageAlt: input.imageAlt || `${title} service by 24 Pest Control in Mumbai`,
    keywords: [`${title.toLowerCase()} Mumbai`, `${noun.toLowerCase()} control`, `${noun.toLowerCase()} treatment near me`],
    pest: noun,
    facts: [
      { label: "Inspection", value: "Free, before any treatment" },
      { label: "Need to vacate?", value: "Depends on method — we confirm in advance" },
      { label: "Products", value: "CIB&RC-registered, used as per label" },
      { label: "Warranty", value: "Written, period as per plan" },
      { label: "Best for", value: "Homes, offices, shops and societies" },
    ],
    signs: [],
    sections: [],
    process: [
      { name: "Inspect", text: "We inspect the property to identify the pest, the extent of the problem and the conditions attracting it." },
      { name: "Recommend", text: "You get a clear treatment plan, preparation steps and a fixed written quote." },
      { name: "Treat", text: "Trained technicians apply targeted treatment with registered products, following label directions." },
      { name: "Follow up", text: "We schedule follow-ups as per plan and share prevention advice." },
    ],
    preparation: [
      "Store open food in sealed containers.",
      "Clear access to the areas where you have seen pest activity.",
      "Keep children and pets in another room during treatment.",
    ],
    aftercare: [
      "Follow the re-entry time given by the technician.",
      "Avoid washing treated cracks and surfaces for the advised period.",
      "Report any renewed activity during the service period.",
    ],
    prevention: [
      "Fix leaks and reduce moisture.",
      "Seal gaps around pipes, doors and windows.",
      "Keep garbage covered and clear it daily.",
    ],
    faqs: [...genericServiceFaqs(title), ...GENERAL_FAQS].slice(0, 12),
    related: [],
  };
}

/** Merge FAQ lists, de-duplicating by question, and return exactly `count` items (padding with general FAQs). */
export function buildFaqList(sources: FaqItem[][], count = 12): FaqItem[] {
  const seen = new Set<string>();
  const out: FaqItem[] = [];
  const key = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  for (const list of [...sources, GENERAL_FAQS]) {
    for (const faq of list) {
      if (!faq?.question?.trim() || !faq?.answer?.trim()) continue;
      const k = key(faq.question);
      if (seen.has(k)) continue;
      seen.add(k);
      out.push({ question: faq.question.trim(), answer: faq.answer.trim() });
      if (out.length === count) return out;
    }
  }
  return out;
}

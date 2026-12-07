import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Error: MONGODB_URI is not defined in .env");
  process.exit(1);
}

const TestimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    serviceSlug: { type: String, trim: true, lowercase: true, index: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

if (
  mongoose.models.Testimonial &&
  !mongoose.models.Testimonial.schema.path("serviceSlug")
) {
  delete mongoose.models.Testimonial;
}

const Testimonial =
  mongoose.models.Testimonial || mongoose.model("Testimonial", TestimonialSchema);

const TESTIMONIALS = [
  {
    name: "Priya Deshmukh",
    designation: "Resident, Andheri West",
    service: "Cockroach Control",
    serviceSlug: "cockroach-control",
    rating: 5,
    text: "24 Pest Control did an odourless gel treatment in our modular kitchen without asking us to empty the cabinets. Within a week, the cockroach problem was completely gone and it was totally safe for our toddler.",
  },
  {
    name: "Rajesh Kulkarni",
    designation: "Homeowner, Powai",
    service: "Anti-Termite Treatment",
    serviceSlug: "termite-control",
    rating: 5,
    text: "We noticed termite mud tubes behind our bedroom wardrobe. Their technician inspected the entire flat, explained the drill-fill-seal process clearly, and completed the job neatly with zero mess.",
  },
  {
    name: "Sneha Nair",
    designation: "Resident, Bandra West",
    service: "Bed Bugs Control",
    serviceSlug: "bed-bug-control",
    rating: 5,
    text: "After trying two local sprays that failed, we booked 24 Pest Control for bed bug eradication. Their thorough mattress and frame treatment plus the scheduled follow-up visit finally gave us peaceful sleep.",
  },
  {
    name: "Amitabh Joshi",
    designation: "Facility Manager, Lower Parel",
    service: "Commercial Pest Control",
    serviceSlug: "commercial-pest-control",
    rating: 5,
    text: "We have an annual maintenance contract with 24 Pest Control for our corporate office and pantry. Their team arrives on time for after-hours visits and provides proper service reports for our hygiene audits.",
  },
  {
    name: "Meera Shah",
    designation: "Resident, Borivali West",
    service: "Rodent Control",
    serviceSlug: "rodent-control",
    rating: 5,
    text: "Rats were entering our ground-floor utility area every night. Their technician placed tamper-proof bait stations and also pointed out the exact pipe gaps we needed to seal. Very professional guidance.",
  },
  {
    name: "Vikramjit Singh",
    designation: "Restaurant Owner, Malad West",
    service: "Cockroach Control",
    serviceSlug: "cockroach-control",
    rating: 5,
    text: "For a commercial kitchen, pest control has to be both effective and food-safe. 24 Pest Control uses govt.-approved odourless gel and scheduled monthly checks that keep our kitchen spotless.",
  },
  {
    name: "Anjali Patwardhan",
    designation: "Society Secretary, Thane West",
    service: "Mosquito Control",
    serviceSlug: "mosquito-control",
    rating: 5,
    text: "Our housing society booked thermal fogging and larvicide treatment across the garden and basement parking during monsoon. The mosquito count dropped noticeably from the very first evening.",
  },
  {
    name: "Sandeep Malhotra",
    designation: "Homeowner, Dadar East",
    service: "Wood Borer Treatment",
    serviceSlug: "wood-borer-control",
    rating: 5,
    text: "We saw fine wood powder falling from our teakwood dining table and cabinets. Their wood-injection treatment stopped the infestation without damaging the polish. Transparent pricing and polite staff.",
  },
  {
    name: "Farhan Shaikh",
    designation: "Operations Lead, Goregaon East",
    service: "General Pest Control",
    serviceSlug: "general-pest-control",
    rating: 4,
    text: "Booked same-day general pest control for our newly renovated office space. The crew arrived slightly ahead of schedule, covered all workstations and washrooms carefully, and gave clear re-entry instructions.",
  },
  {
    name: "Kavita Iyer",
    designation: "Resident, Navi Mumbai",
    service: "Anti-Termite Treatment",
    serviceSlug: "termite-control",
    rating: 5,
    text: "Got pre-renovation anti-termite treatment done for our 3 BHK flat. They shared a written estimate upfront, explained the warranty terms clearly, and finished the entire job in under two hours.",
  },
];

async function seedTestimonials() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected! Seeding testimonials...");

    const operations = TESTIMONIALS.map((item) => ({
      updateOne: {
        filter: { name: item.name, designation: item.designation },
        update: { $set: item },
        upsert: true,
      },
    }));

    const result = await Testimonial.bulkWrite(operations);
    console.log(
      `Done! Inserted: ${result.upsertedCount}, Updated: ${result.modifiedCount}, Total Processed: ${TESTIMONIALS.length}`
    );
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected.");
  }
}

seedTestimonials();
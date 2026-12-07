import { refreshPublicContent } from "@/lib/revalidate";
import { TAGS } from "@/lib/data";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Location from "@/models/Location";
import { requireAdmin } from "@/lib/adminAuth";
import { normalizeSlug } from "@/lib/site";

// 🟢 GET ALL LOCATIONS (Admin Panel me show karne ke liye)
export async function GET(request: Request) {
  const authResponse = await requireAdmin(request);
  if (authResponse) return authResponse;

  try {
    await dbConnect();
    const locations = await Location.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, locations });
  } catch (error) {
    console.error("Admin locations fetch error:", error);
    return NextResponse.json({ success: false, message: "Server Error" }, { status: 500 });
  }
}

// 🟢 POST NEW LOCATION (Admin form save karne ke liye)
export async function POST(req: Request) {
  const authResponse = await requireAdmin(req);
  if (authResponse) return authResponse;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid location data." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ success: false, message: "Invalid location data." }, { status: 400 });
  }

  const values = body as Record<string, unknown>;
  const name = typeof values.name === "string" ? values.name.trim() : "";
  const safeSlug = normalizeSlug(
    typeof values.slug === "string" && values.slug.trim() ? values.slug : name,
  );
  if (!name || name.length > 120 || !safeSlug || safeSlug.length > 120) {
    return NextResponse.json({ success: false, message: "Enter a location name and a valid URL slug." }, { status: 422 });
  }

  try {
    await dbConnect();
    const newLocation = await Location.create({
      name,
      slug: safeSlug,
      heading: values.heading,
      shortDescription: values.shortDescription,
      detailedContent: values.detailedContent,
      metaTitle: values.metaTitle,
      metaDescription: values.metaDescription,
      isActive: true
    });

    refreshPublicContent(TAGS.locations);
    return NextResponse.json({ success: true, location: newLocation }, { status: 201 });
  } catch (error) {
    console.error("Location POST Error:", error);
    
    // Handle Duplicate Entry Error (MongoDB code 11000)
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return NextResponse.json(
        { success: false, message: "This Location name or URL slug already exists!" }, 
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, message: "Failed to save location data to database." }, 
      { status: 500 }
    );
  }
}

// 🔴 DELETE LOCATION
export async function DELETE(req: Request) {
  const authResponse = await requireAdmin(req);
  if (authResponse) return authResponse;

  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ success: false, message: "ID is required" }, { status: 400 });

    await Location.findByIdAndDelete(id);
    refreshPublicContent(TAGS.locations);
    return NextResponse.json({ success: true, message: "Location deleted successfully" });
  } catch (error) {
    console.error("Admin location delete error:", error);
    return NextResponse.json({ success: false, message: "Error deleting location" }, { status: 500 });
  }
}
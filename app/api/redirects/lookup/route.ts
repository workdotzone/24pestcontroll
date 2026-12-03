import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Redirect from "@/models/Redirect";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const path = searchParams.get("path")?.trim().toLowerCase();
    await dbConnect();
    // No path: every active rule, so proxy.ts can match in memory instead of querying per request.
    if (!path) {
      const rules = await Redirect.find({ isActive: true }, { source: 1, destination: 1, permanent: 1, _id: 0 }).lean();
      return NextResponse.json({ rules });
    }

    const rule = await Redirect.findOneAndUpdate(
      { source: path, isActive: true },
      { $inc: { hits: 1 } },
      { returnDocument: "after" }
    ).lean();

    if (!rule) return NextResponse.json(null);

    return NextResponse.json({
      destination: rule.destination,
      permanent: rule.permanent,
    });
  } catch {
    return NextResponse.json(null);
  }
}
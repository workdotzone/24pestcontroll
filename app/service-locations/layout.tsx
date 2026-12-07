import type { Metadata } from "next";
import { SITE, SITE_URL } from "@/lib/site";

const SITE_NAME = "24 Pest Control";
const PAGE_URL = `${SITE_URL}/service-locations`;
const PAGE_TITLE = `Pest Control Service Locations in Mumbai | ${SITE_NAME}`;
const PAGE_DESCRIPTION =
  "Areas we serve for pest control in Mumbai, Thane, Navi Mumbai and Pune. Find your area and book a free inspection.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "pest control service locations Mumbai",
    "pest control near me Mumbai",
    "eco friendly pest control Thane",
    "herbal pest control Navi Mumbai",
    "same day pest control Mumbai",
    "odourless pest control services",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}${SITE.defaultOgImage}`,
        width: 1200,
        height: 630,
        alt: "24 Pest Control Service Locations across Mumbai, Thane and Navi Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}${SITE.defaultOgImage}`],
  },
};

export default function ServiceLocationsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
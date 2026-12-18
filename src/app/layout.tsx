import type { Metadata } from "next";
import { Cinzel, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://theusapatriotproject.net";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "USA Patriot Project | Unite · Organize · Take Action",
    template: "%s | USA Patriot Project",
  },
  description:
    "The USA Patriot Project unites Americans to organize locally and take peaceful civic action around shared constitutional principles.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "USA Patriot Project",
    title: "USA Patriot Project | Unite · Organize · Take Action",
    description:
      "A civic network for Americans who want to stand together, stay informed, and build lasting community.",
    images: [
      {
        url: "/images/header.jpg",
        width: 1500,
        height: 500,
        alt: "USA Patriot Project banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@USAPatriotProjt",
    creator: "@USAPatriotProjt",
    title: "USA Patriot Project | Unite · Organize · Take Action",
    description:
      "Unite · Organize · Take Action — civic organizing for a stronger America.",
    images: ["/images/header.jpg"],
  },
  icons: {
    icon: "/images/header.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${sourceSans.variable} h-full max-w-full overflow-x-hidden antialiased`}
    >
      <body className="flex min-h-full max-w-full flex-col overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

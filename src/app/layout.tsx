import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'Indabo Café Kiyovu | Premium Rwandan Coffee Experience',
  description: 'Discover Indabo Café Kiyovu, your local spot for ethically sourced Rwandan coffee, delicious pastries, and a warm, inviting atmosphere in the heart of Kiyovu. Experience quality and community.',
  keywords: ["Indabo Café Kiyovu, Rwandan coffee, coffee shop, Kiyovu, pastries, local coffee, artisan coffee, café, Kigali coffee, specialty coffee"],
  openGraph: {
    "title": "Indabo Café Kiyovu | Premium Rwandan Coffee Experience",
    "description": "Discover Indabo Café Kiyovu, your local spot for ethically sourced Rwandan coffee, delicious pastries, and a warm, inviting atmosphere in the heart of Kiyovu. Experience quality and community.",
    "url": "https://www.indabocafe.com",
    "siteName": "Indabo Café Kiyovu",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/young-male-barista-preparing-coffee-coffee-shop_1303-31774.jpg",
        "alt": "Indabo Café Kiyovu interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Indabo Café Kiyovu | Premium Rwandan Coffee Experience",
    "description": "Discover Indabo Café Kiyovu, your local spot for ethically sourced Rwandan coffee, delicious pastries, and a warm, inviting atmosphere in the heart of Kiyovu. Experience quality and community.",
    "images": [
      "http://img.b2bpic.net/free-photo/young-male-barista-preparing-coffee-coffee-shop_1303-31774.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

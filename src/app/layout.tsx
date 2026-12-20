import type { Metadata } from "next";
import "./globals.css";
import { OG_IMAGE, PERSON_NAME, SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Shoxjahon Bekchanov",
    "Shohjahon Bekchanov",
    "ShoxjahonOS",
    "Shoxjahon OS",
    "Bekchanov Shoxjahon",
    "Full-Stack Developer",
    "AI Engineering",
    "front-end dasturchi",
    "frontend developer",
    "Telegram bot",
    "portfolio",
    "Xiva",
    "Khiva",
    "Xorazm",
    "Uzbekistan",
  ],
  authors: [{ name: PERSON_NAME, url: SITE_URL }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["uz_UZ", "ru_RU"],
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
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
  applicationName: SITE_NAME,
  verification: { google: "QL1vUDrB5e9hdNT9j2wfpbyvA6dlSlSx_mKcLWeBgDU" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

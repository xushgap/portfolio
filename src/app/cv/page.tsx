import type { Metadata } from "next";
import CVClient from "@/components/CVClient";
import { OG_IMAGE, PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const url = `${SITE_URL}/cv`;
const title = `CV — ${PERSON_NAME} | Full-Stack Developer`;
const description =
  "Curriculum Vitae of Shoxjahon Bekchanov — Junior Full-Stack Developer & AI Engineering based in Khiva, Uzbekistan. Skills, selected projects, education, and contact.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "profile",
    url,
    title,
    description,
    siteName: SITE_NAME,
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
};

export default function CVPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: PERSON_NAME, item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "CV", item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <CVClient />
    </>
  );
}

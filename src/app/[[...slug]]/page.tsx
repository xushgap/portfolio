import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  OG_IMAGE,
  PERSON_ALT_NAMES,
  PERSON_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import OS from "@/components/OS";
import { projects, profile } from "@/content/data";

type Props = { params: { slug?: string[] } };

const VALID_ROOT_SLUGS = ["about", "projects", "comments", "order"];

function isValidSlug(s: string[]) {
  if (s.length === 0) return true;
  if (s.length === 1) return VALID_ROOT_SLUGS.includes(s[0]);
  if (s.length === 2 && s[0] === "projects") return projects.some((p) => p.slug === s[1]);
  return false;
}

export function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["about"] },
    { slug: ["projects"] },
    { slug: ["comments"] },
    { slug: ["order"] },
    ...projects.map((p) => ({ slug: ["projects", p.slug] })),
  ];
}

export function generateMetadata({ params }: Props): Metadata {
  const s = params.slug ?? [];
  if (!isValidSlug(s)) return { title: "404", robots: { index: false, follow: false } };

  const url = s.length ? `${SITE_URL}/${s.join("/")}` : SITE_URL;
  const baseMeta = {
    alternates: { canonical: url },
  };

  if (s[0] === "projects" && s[1]) {
    const p = projects.find((x) => x.slug === s[1])!;
    const title = `${p.name} — ${PERSON_NAME} | ${SITE_NAME}`;
    const description = `${p.name} by ${PERSON_NAME}: ${p.summary.en}`;
    return {
      ...baseMeta,
      title,
      description,
      openGraph: { type: "article", url, title, description, siteName: SITE_NAME, images: [OG_IMAGE] },
      twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    };
  }
  if (s[0] === "projects") {
    const title = `Projects by ${PERSON_NAME} — ${SITE_NAME}`;
    const description = `Explore web apps, SaaS platforms, Telegram bots, and Mini Apps created by ${PERSON_NAME} (${SITE_NAME}).`;
    return {
      ...baseMeta,
      title,
      description,
      openGraph: { type: "website", url, title, description, siteName: SITE_NAME, images: [OG_IMAGE] },
      twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    };
  }
  if (s[0] === "order") {
    const title = `Order a Project — ${PERSON_NAME} | ${SITE_NAME}`;
    const description = `Hire ${PERSON_NAME} for websites, web apps, Telegram bots, Mini Apps, CRM systems, SaaS, and AI integration.`;
    return {
      ...baseMeta,
      title,
      description,
      openGraph: { type: "website", url, title, description, siteName: SITE_NAME, images: [OG_IMAGE] },
      twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    };
  }
  if (s[0] === "comments") {
    const title = `Comments — ${PERSON_NAME} | ${SITE_NAME}`;
    const description = `Leave feedback or read comments on ${PERSON_NAME}’s portfolio (${SITE_NAME}).`;
    return {
      ...baseMeta,
      title,
      description,
      openGraph: { type: "website", url, title, description, siteName: SITE_NAME, images: [OG_IMAGE] },
      twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    };
  }
  if (s[0] === "about") {
    const title = `About ${PERSON_NAME} — Full-Stack Developer | ${SITE_NAME}`;
    const description = profile.bio.en[0];
    return {
      ...baseMeta,
      title,
      description,
      openGraph: { type: "profile", url, title, description, siteName: SITE_NAME, images: [OG_IMAGE] },
      twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    };
  }
  return {
    ...baseMeta,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    openGraph: { type: "website", url: SITE_URL, title: SITE_TITLE, description: SITE_DESCRIPTION, siteName: SITE_NAME, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION, images: [OG_IMAGE.url] },
  };
}

function buildSchema(s: string[]) {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;

  const personNode = {
    "@type": "Person",
    "@id": personId,
    name: PERSON_NAME,
    givenName: "Shoxjahon",
    familyName: "Bekchanov",
    alternateName: PERSON_ALT_NAMES,
    url: SITE_URL,
    email: "mailto:bekchanovv1@gmail.com",
    jobTitle: "Full-Stack Developer",
    description: SITE_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Khiva",
      addressRegion: "Khorezm",
      addressCountry: "UZ",
    },
    knowsAbout: [
      "Full-Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Python",
      "Tailwind CSS",
      "Telegram Bot API",
      "Telegram Mini Apps",
      "Supabase",
      "PostgreSQL",
      "SaaS",
      "CRM",
      "AI Integration",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Generative AI Automation",
        credentialCategory: "specialization",
        url: "https://www.coursera.org/account/accomplishments/specialization/certificate/NITXIZDXRAK9",
        recognizedBy: { "@type": "Organization", name: "Vanderbilt University / Coursera" },
      },
    ],
    sameAs: [
      "https://github.com/xushgap",
      "https://dev.to/xushgap",
      "https://www.fiverr.com/shbvv1",
      "https://t.me/shbvv1",
    ],
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": websiteId,
    name: SITE_NAME,
    alternateName: ["Shoxjahon OS", `${PERSON_NAME} Portfolio`],
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": personId },
    inLanguage: ["en", "uz", "ru"],
  };

  if (s.length === 0) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        websiteNode,
        personNode,
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#profilepage`,
          url: SITE_URL,
          name: SITE_TITLE,
          description: SITE_DESCRIPTION,
          isPartOf: { "@id": websiteId },
          mainEntity: { "@id": personId },
        },
      ],
    };
  }

  if (s[0] === "projects" && s[1]) {
    const p = projects.find((x) => x.slug === s[1])!;
    const url = `${SITE_URL}/projects/${p.slug}`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        personNode,
        {
          "@type": "CreativeWork",
          name: p.name,
          url,
          description: p.summary.en,
          author: { "@id": personId },
          datePublished: `${p.year}-01-01`,
          keywords: p.stack.join(", "),
          ...(p.live ? { sameAs: p.live } : {}),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: PERSON_NAME, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
            { "@type": "ListItem", position: 3, name: p.name, item: url },
          ],
        },
      ],
    };
  }

  const labelMap: Record<string, string> = {
    about: "About",
    projects: "Projects",
    order: "Order",
    comments: "Comments",
  };
  const label = labelMap[s[0]] ?? s[0];
  const url = `${SITE_URL}/${s[0]}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PERSON_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: label, item: url },
        ],
      },
    ],
  };
}

export default function Page({ params }: Props) {
  const s = params.slug ?? [];
  if (!isValidSlug(s)) notFound();
  const schema = buildSchema(s);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <OS slug={s} />
    </>
  );
}

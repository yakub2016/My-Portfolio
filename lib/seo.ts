import { profile, skillGroups } from "./data";

/*
 * SEO facts in one place. Every value comes from the portfolio's own data,
 * or from details you supplied (site URL, location, company). Add a technology
 * here only once it is true for you and shown on the site.
 */

export const siteUrl = "https://yakub-moodu.vercel.app";

export const seoTitle = "Yakub Moodu · Full-Stack Developer in Hyderabad, India";

export const seoDescription =
  "Yakub Moodu, Full-Stack Developer in Hyderabad, India. Building web apps and REST APIs with Node.js, Express.js, React.js and TypeScript, deployed on AWS.";

export const seoKeywords = [
  "Yakub Moodu",
  "Full-Stack Developer Hyderabad",
  "Node.js Developer Hyderabad",
  "React.js Developer Hyderabad",
  "TypeScript Developer Hyderabad",
  "Backend Developer Hyderabad",
  "Node.js and React Developer India",
];

export const socialProfiles = [
  `https://github.com/${profile.github}`,
  profile.linkedin,
  profile.x,
];

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const pageId = `${siteUrl}/#profile-page`;

/** Technologies taken from the portfolio's skill list, so the structured data matches the page. */
const knowsAbout = [
  ...new Set([
    ...skillGroups.flatMap((g) => g.items),
    "Amazon Web Services",
    "REST API development",
    "Payment gateway integration",
  ]),
];

/** JSON-LD graph: Person, WebSite and ProfilePage, linked by @id. */
export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        givenName: profile.firstName,
        alternateName: profile.firstName,
        url: siteUrl,
        image: `https://github.com/${profile.github}.png?size=460`,
        jobTitle: profile.role,
        worksFor: { "@type": "Organization", name: profile.company },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          addressCountry: "IN",
        },
        knowsAbout,
        sameAs: socialProfiles,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: `${profile.name} · Portfolio`,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: siteUrl,
        name: seoTitle,
        description: seoDescription,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };
}

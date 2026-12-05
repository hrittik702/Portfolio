import { profile } from "../content/profile.js";
import { featuredProjects } from "../content/projects.js";
import { researchStudies } from "../content/research.js";

const SITE_URL = profile.siteUrl.replace(/\/+$/, "");

function normalizePath(pathname) {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" || trimmed === "/index.html" ? "/" : trimmed;
}

export function isValidPortfolioPath(pathname) {
  return normalizePath(pathname) === "/";
}

export function getAllPrerenderRoutes() {
  return ["/"];
}

export function getRouteSeo(pathname) {
  const cleanPath = normalizePath(pathname);

  if (cleanPath === "/") {
    return {
      title: `${profile.name} — ${profile.role}`,
      description:
        "Full-stack developer building React 19 + Firebase portals, Express 5 + MySQL/MongoDB applications, C++ algorithmic solutions, and ongoing ML research on environmental time-series imputation.",
      canonical: `${SITE_URL}/`,
      robots: "index, follow",
      ogType: "website",
      ogImage: `${SITE_URL}/Assets/og-preview.png`,
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: `${profile.name} — ${profile.role}`,
            description: profile.shortIntro,
          },
          {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/#webpage`,
            url: `${SITE_URL}/`,
            name: `${profile.name} — Single-Page Engineering Portfolio`,
            mainEntity: { "@id": `${SITE_URL}/#person` },
          },
          {
            "@type": "Person",
            "@id": `${SITE_URL}/#person`,
            name: profile.name,
            alternateName: profile.handle,
            url: `${SITE_URL}/`,
            image: `${SITE_URL}${profile.portrait.src}`,
            jobTitle: profile.role,
            email: `mailto:${profile.email}`,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Gorakhpur",
              addressRegion: "Uttar Pradesh",
              addressCountry: "IN",
            },
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: "Rajkiya Engineering College, Ambedkar Nagar",
            },
            sameAs: [
              profile.socials.github.url,
              profile.socials.linkedin.url,
              profile.socials.leetcode.url,
            ],
            knowsAbout: [
              "Full-Stack Web Development",
              "React",
              "Node.js",
              "Express.js",
              "MySQL",
              "MongoDB",
              "Firebase",
              "C++ Data Structures & Algorithms",
              "Time-Series Machine Learning",
            ],
          },
          ...featuredProjects.map((project) => ({
            "@type": "SoftwareSourceCode",
            name: project.name,
            description: project.summary,
            codeRepository: project.links.repository,
            url: project.links.live || project.links.repository,
            programmingLanguage: project.stack,
            author: { "@id": `${SITE_URL}/#person` },
          })),
          ...researchStudies.map((study) => ({
            "@type": "CreativeWork",
            name: study.title,
            description: study.summary,
            keywords: study.domain,
            author: { "@id": `${SITE_URL}/#person` },
          })),
        ],
      },
    };
  }

  return {
    title: `404 | ${profile.name}`,
    description: "Requested path does not exist on Hrittik Maurya's single-page portfolio.",
    canonical: `${SITE_URL}/`,
    robots: "noindex, nofollow",
    ogType: "website",
    ogImage: `${SITE_URL}/Assets/og-preview.png`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `404 — Page Not Found | ${profile.name}`,
      url: `${SITE_URL}/`,
    },
  };
}

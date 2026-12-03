import { profile } from "../content/profile.js";
import { featuredProjects, getProjectBySlug } from "../content/projects.js";
import { researchStudies, getResearchBySlug } from "../content/research.js";

export const SITE_URL = profile.siteUrl;

export function getAllPrerenderRoutes() {
  return [
    "/",
    "/projects",
    ...featuredProjects.map((p) => `/projects/${p.slug}`),
    "/research",
    ...researchStudies.map((r) => `/research/${r.slug}`),
    "/about",
    "/resume",
    "/404",
  ];
}

export function getRouteSeo(pathname) {
  const cleanPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "") || "/";
  const canonical =
    cleanPath === "/404" ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`;
  const ogImage = `${SITE_URL}/Assets/og-preview.png`;

  if (cleanPath === "/") {
    return {
      title: `${profile.name} — Full-Stack Developer`,
      description:
        "Hrittik Maurya — Full-Stack Developer building React 19, Node.js, Express, MySQL, MongoDB, and Firebase applications alongside C++ DSA and ML time-series research.",
      canonical,
      ogType: "website",
      ogImage,
      robots: "index, follow",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.role,
        url: SITE_URL,
        email: `mailto:${profile.email}`,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Rajkiya Engineering College, Ambedkar Nagar",
        },
        sameAs: [
          profile.socials.github.url,
          profile.socials.linkedin.url,
          profile.socials.leetcode.url,
        ],
      },
    };
  }

  if (cleanPath === "/projects") {
    return {
      title: `Projects & Case Studies — ${profile.name}`,
      description:
        "Full-stack software engineering case studies by Hrittik Maurya: Connect-Karo (React & Firebase), Shelfwise (Express & MySQL), and Stayly (Express & MongoDB).",
      canonical,
      ogType: "website",
      ogImage,
      robots: "index, follow",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Projects — ${profile.name}`,
        url: canonical,
      },
    };
  }

  if (cleanPath.startsWith("/projects/")) {
    const slug = cleanPath.slice("/projects/".length);
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.name} — Case Study | ${profile.name}`,
        description: project.tagline,
        canonical,
        ogType: "article",
        ogImage: project.preview ? `${SITE_URL}${project.preview.src}` : ogImage,
        robots: "index, follow",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: project.name,
          description: project.summary,
          codeRepository: project.links.repository,
          programmingLanguage: project.stack,
          author: {
            "@type": "Person",
            name: profile.name,
          },
        },
      };
    }
  }

  if (cleanPath === "/research") {
    return {
      title: `Research & ML Explorations — ${profile.name}`,
      description:
        "Applied machine-learning and deep sequence modeling research by Hrittik Maurya, investigating CNNs and Transformers for air-pollution time-series imputation.",
      canonical,
      ogType: "website",
      ogImage,
      robots: "index, follow",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Research — ${profile.name}`,
        url: canonical,
      },
    };
  }

  if (cleanPath.startsWith("/research/")) {
    const slug = cleanPath.slice("/research/".length);
    const study = getResearchBySlug(slug);
    if (study) {
      return {
        title: `${study.shortTitle} — Research | ${profile.name}`,
        description: study.summary,
        canonical,
        ogType: "article",
        ogImage,
        robots: "index, follow",
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: study.title,
          description: study.summary,
          author: {
            "@type": "Person",
            name: profile.name,
          },
        },
      };
    }
  }

  if (cleanPath === "/about") {
    return {
      title: `About, Toolkit & C++ DSA — ${profile.name}`,
      description:
        "Background, engineering philosophy, C++ data-structures & algorithms highlights, full-stack toolkit, and academic timeline of Hrittik Maurya.",
      canonical,
      ogType: "profile",
      ogImage,
      robots: "index, follow",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: canonical,
        mainEntity: {
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.role,
        },
      },
    };
  }

  if (cleanPath === "/resume") {
    return {
      title: `Résumé & Engineering Dossier — ${profile.name}`,
      description:
        "Structured full-stack engineering résumé for Hrittik Maurya covering React, Node.js, Express, MySQL, MongoDB, C++ DSA, projects, and B.Tech IT education.",
      canonical,
      ogType: "website",
      ogImage,
      robots: "index, follow",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `Résumé — ${profile.name}`,
        url: canonical,
      },
    };
  }

  return {
    title: `404 — Signal Lost | ${profile.name}`,
    description: "Requested route could not be located on Hrittik Maurya's portfolio.",
    canonical,
    ogType: "website",
    ogImage,
    robots: "noindex, nofollow",
    jsonLd: null,
  };
}

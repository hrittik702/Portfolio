import { describe, expect, it } from "vitest";
import { featuredProjects } from "../src/content/projects.js";
import { researchStudies } from "../src/content/research.js";
import {
  getAllPrerenderRoutes,
  getRouteSeo,
  isValidPortfolioPath,
} from "../src/routes/seo.js";

describe("single-page SEO and route manifest", () => {
  it("prerenders strictly the single canonical root route", () => {
    expect(getAllPrerenderRoutes()).toEqual(["/"]);
    expect(isValidPortfolioPath("/")).toBe(true);
    expect(isValidPortfolioPath("/index.html")).toBe(true);
    expect(isValidPortfolioPath("/projects")).toBe(false);
  });

  it("provides full Schema.org structured data for projects and research on root", () => {
    const seo = getRouteSeo("/");
    expect(seo.robots).toBe("index, follow");
    expect(seo.canonical).toMatch(/\/$/);
    expect(seo.jsonLd["@graph"].length).toBeGreaterThanOrEqual(
      3 + featuredProjects.length + researchStudies.length,
    );
  });

  it("marks unknown routes with 404 metadata and noindex", () => {
    const seo = getRouteSeo("/unknown");
    expect(seo.title).toContain("404");
    expect(seo.robots).toContain("noindex");
  });
});

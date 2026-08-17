import type { Metadata } from "next";
import { resources, services } from "./content";
import { IS_INDEXABLE_PRODUCTION, SITE_URL } from "./config";

type SeoEntry = { title: string; description: string };

const pages: Record<string, SeoEntry> = {
  home: {
    title: "Strategic Organizational Advisory & Executive Partnership | WSP",
    description: "WSP helps business, nonprofit and human-services leaders build structure, strengthen operations, add executive capacity and move complex organizational work into execution.",
  },
  about: {
    title: "About WSP | Organizational Strategy and Executive Leadership",
    description: "Learn how Lee C. Wallace and WSP connect organizational strategy, operating structure, executive support and implementation across business, nonprofit and human-services environments.",
  },
  services: {
    title: "Organizational Strategy, Operations & Executive Services",
    description: "Explore WSP services to build, strengthen, restructure, optimize, fund, lead, expand and sustain businesses, nonprofits and human-services organizations.",
  },
  "who-we-serve": {
    title: "Who WSP Serves | Business, Nonprofit & Human Services",
    description: "Strategic, operational and executive support for startups, established organizations, nonprofits, human-services providers, growing teams and organizations in transition.",
  },
  "how-we-work": {
    title: "How WSP Works | From Assessment to Sustainable Capacity",
    description: "See WSP’s disciplined approach to assessment, strategy, structure, implementation, leadership, measurement, adaptation and organizational sustainability.",
  },
  pricing: {
    title: "WSP Pricing | Advisory, Projects & Fractional Leadership",
    description: "Review starting ranges for WSP strategic advisory, organizational projects, funding services, signature packages and fractional or interim executive leadership.",
  },
  "private-engagements": {
    title: "Private & Confidential Executive Engagements",
    description: "Explore discreet WSP advisory, embedded, fractional and interim executive engagements for sensitive organizational work and leadership transitions.",
  },
  resources: {
    title: "Organizational Strategy & Leadership Resources",
    description: "Use WSP checklists and strategic briefings for organizational readiness, funding readiness, restructuring and executive leadership decisions.",
  },
  contact: {
    title: "Contact Wallace Strategic Partners",
    description: "Request an organizational assessment or confidential executive discovery with WSP. Share the situation, desired outcome and support your organization may need.",
  },
};

const serviceSeo: Record<string, SeoEntry> = {
  build: { title: "Organizational Formation & Infrastructure Advisory", description: "Build a business, nonprofit, department or program with clear governance, roles, policies, systems, staffing and an implementation roadmap." },
  strengthen: { title: "Organizational Capacity & Operations Advisory", description: "Strengthen leadership, departments, workflows, performance practices and infrastructure when organizational growth has outpaced internal capacity." },
  restructure: { title: "Organizational Restructuring & Turnaround Advisory", description: "Realign roles, departments, leadership and operations through organizational assessment, stabilization, restructuring and transition support." },
  optimize: { title: "Operations, Workflow & Technology Optimization", description: "Improve workflows, SOPs, documentation, administrative systems and technology to reduce friction and support more consistent execution." },
  fund: { title: "Funding Strategy, Grant Writing & Readiness", description: "Assess funding readiness and develop grant, contract, partnership and revenue strategies aligned with organizational capacity and program goals." },
  lead: { title: "Fractional & Interim Executive Leadership", description: "Add executive advisory, fractional leadership or interim operating capacity during growth, transition, restructuring or a critical initiative." },
  expand: { title: "Program, Department & Market Expansion Advisory", description: "Plan and launch programs, departments, service lines, locations, markets and revenue streams with coordinated staffing, budgets and operations." },
  sustain: { title: "Organizational Sustainability & Continuity Planning", description: "Build the leadership, measurement, financial, workforce and knowledge infrastructure required for long-term organizational continuity." },
};

for (const service of services) {
  const seo = serviceSeo[service.key];
  pages[`services/${service.key}`] = {
    title: seo.title,
    description: seo.description,
  };
}

for (const resource of resources) {
  pages[`resources/${resource.key}`] = {
    title: `${resource.title} | WSP Resources`,
    description: resource.summary,
  };
}

export function metadataForPath(rawPath: string): Metadata {
  const path = rawPath.replace(/^\/+|\/+$/g, "") || "home";
  const entry = pages[path] ?? {
    title: "Wallace Strategic Partners",
    description: "Strategic advisory, organizational development and executive support for businesses, nonprofits and human-services organizations.",
  };
  const canonical = path === "home" ? "/" : `/${path}`;
  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical },
    robots: IS_INDEXABLE_PRODUCTION ? { index: true, follow: true } : { index: false, follow: false, noarchive: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Wallace Strategic Partners",
      title: entry.title,
      description: entry.description,
      url: new URL(canonical, SITE_URL).toString(),
      images: [{ url: new URL("/og-image.png", SITE_URL).toString(), width: 1200, height: 630, alt: "Wallace Strategic Partners" }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [new URL("/og-image.png", SITE_URL).toString()],
    },
  };
}

export const indexablePaths = Object.keys(pages).map((path) => path === "home" ? "" : path);

export function isKnownPath(rawPath: string) {
  const path = rawPath.replace(/^\/+|\/+$/g, "") || "home";
  return Object.prototype.hasOwnProperty.call(pages, path);
}

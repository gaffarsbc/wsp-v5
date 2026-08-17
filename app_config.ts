export const WSP_EMAIL = "wallacestrategicpartners@gmail.com";
export const WSP_NAME = "Wallace Strategic Partners";
export const WSP_DESCRIPTOR = "Strategic Organizational Advisory & Executive Partnership";
export const WSP_TAGLINE = "Strategy. Structure. Leadership. Execution. Growth.";

function configuredSiteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.origin : null;
  } catch {
    return null;
  }
}

export const PRODUCTION_SITE_URL = configuredSiteUrl();
export const SITE_URL = PRODUCTION_SITE_URL ?? "http://localhost:3000";

export function isPreviewHostname(hostname: string) {
  const host = hostname.toLowerCase().split(":")[0];
  return host === "localhost" || host === "127.0.0.1" || host.endsWith(".workers.dev") || host.endsWith(".chatgpt.site");
}

export const IS_INDEXABLE_PRODUCTION = Boolean(
  PRODUCTION_SITE_URL && !isPreviewHostname(new URL(PRODUCTION_SITE_URL).hostname),
);


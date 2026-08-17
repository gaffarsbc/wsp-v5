import { chmod, copyFile, mkdir, rm } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();

// Managed source directories are rebuilt from the flat GitHub upload files on
// every build. This also prevents stale files from an older repository version
// from changing the deployment.
const managedDirectories = ["app", "public", "worker", "build", "scripts", ".openai"];
for (const directory of managedDirectories) {
  await rm(resolve(root, directory), { recursive: true, force: true });
}

const files = {
  "openai_hosting.json": ".openai/hosting.json",
  "app_catchall_page.tsx": "app/[...slug]/page.tsx",
  "app_api_contact_route.ts": "app/api/contact/route.ts",
  "app_component_BrandLogo.tsx": "app/components/BrandLogo.tsx",
  "app_component_SocialLinks.tsx": "app/components/SocialLinks.tsx",
  "app_config.ts": "app/config.ts",
  "app_content.ts": "app/content.ts",
  "app_generated_social-links.ts": "app/generated/social-links.ts",
  "app_globals.css": "app/globals.css",
  "app_layout.tsx": "app/layout.tsx",
  "app_not-found.tsx": "app/not-found.tsx",
  "app_page.tsx": "app/page.tsx",
  "app_robots.ts": "app/robots.ts",
  "app_seo.ts": "app/seo.ts",
  "app_site.tsx": "app/site.tsx",
  "app_sitemap.ts": "app/sitemap.ts",
  "build_sites-vite-plugin.ts": "build/sites-vite-plugin.ts",
  "logo_dark.svg": "public/brand/logo/dark.svg",
  "logo_light.svg": "public/brand/logo/light.svg",
  "logo_monogram.svg": "public/brand/logo/monogram.svg",
  "logo_primary.svg": "public/brand/logo/primary.svg",
  "social_link_facebook.txt": "public/config/social-links/facebook.txt",
  "social_link_instagram.txt": "public/config/social-links/instagram.txt",
  "social_link_linkedin.txt": "public/config/social-links/linkedin.txt",
  "social_link_youtube.txt": "public/config/social-links/youtube.txt",
  "public_favicon.png": "public/favicon.png",
  "public_og-image.png": "public/og-image.png",
  "public_og-image.svg": "public/og-image.svg",
  "script_build-verified.sh": "scripts/build-verified.sh",
  "script_generate-social-links.mjs": "scripts/generate-social-links.mjs",
  "script_sites-env.sh": "scripts/sites-env.sh",
  "script_validate-artifact.sh": "scripts/validate-artifact.sh",
  "worker_index.ts": "worker/index.ts"
};

for (const [sourceName, targetName] of Object.entries(files)) {
  const source = resolve(root, sourceName);
  const target = resolve(root, targetName);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
  if (targetName.endsWith(".sh")) {
    await chmod(target, 0o755);
  }
}

console.log(`Restored ${Object.keys(files).length} project files from the flat GitHub package.`);

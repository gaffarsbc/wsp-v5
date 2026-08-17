import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WspSite } from "../site";
import { isKnownPath, metadataForPath } from "../seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isKnownPath(slug.join("/"))) return {};
  return metadataForPath(slug.join("/"));
}

export default async function SiteRoute({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const path = slug.join("/");
  if (!isKnownPath(path)) notFound();
  return <WspSite path={path} />;
}

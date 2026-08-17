import { WspSite } from "./site";
import { metadataForPath } from "./seo";

export const metadata = metadataForPath("home");

export default function Home() {
  return <WspSite path="home" />;
}

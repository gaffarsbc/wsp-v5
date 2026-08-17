import Link from "next/link";
import { BrandLogo } from "./components/BrandLogo";

export default function NotFound() {
  return (
    <main className="not-found not-found-real">
      <BrandLogo variant="light" width={128} height={68} priority />
      <p className="eyebrow">404 · Page not found</p>
      <h1>The page you requested could not be found.</h1>
      <p>Use the links below to return to Wallace Strategic Partners, review the service pathways or request an organizational assessment.</p>
      <div>
        <Link className="button" href="/">Return home</Link>
        <Link className="button button-outline" href="/services">Explore services</Link>
        <Link className="text-link" href="/contact#inquiry">Request an assessment ↗</Link>
      </div>
    </main>
  );
}

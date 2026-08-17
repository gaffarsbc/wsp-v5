import { socialLinks } from "../generated/social-links";

const platforms = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "youtube", label: "YouTube" },
] as const;

function SocialIcon({ platform }: { platform: (typeof platforms)[number]["key"] }) {
  const paths = {
    linkedin: <><rect x="3" y="9" width="4" height="12" rx="1" /><circle cx="5" cy="5" r="2" /><path d="M10 21V9h4v2c1-1.6 2.3-2.4 4-2.4 3 0 4 2 4 5.3V21h-4v-6.3c0-1.7-.5-2.8-2-2.8-1.5 0-2 1.1-2 2.8V21z" /></>,
    facebook: <path d="M14.2 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8v2.4H7.3V13h3.1v9z" />,
    instagram: <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1.2" /></>,
    youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 6 3-6 3z" fill="#101C2C" /></>,
  };
  return <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false" fill="currentColor">{paths[platform]}</svg>;
}

export function SocialLinks() {
  return (
    <div className="social-links" aria-label="Wallace Strategic Partners social profiles">
      {platforms.map(({ key, label }) => {
        const href = socialLinks[key];
        return href ? (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} profile`}>
            <SocialIcon platform={key} />
          </a>
        ) : (
          <span className="social-link-disabled" key={key} aria-label={`${label} profile is not yet available`} role="img">
            <SocialIcon platform={key} />
          </span>
        );
      })}
    </div>
  );
}

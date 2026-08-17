import Image from "next/image";

const logoSources = {
  primary: "/brand/logo/primary.svg",
  light: "/brand/logo/light.svg",
  dark: "/brand/logo/dark.svg",
  monogram: "/brand/logo/monogram.svg",
} as const;

type BrandLogoProps = {
  variant?: keyof typeof logoSources;
  width?: number;
  height?: number;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
};

export function BrandLogo({
  variant = "light",
  width = 92,
  height = 48,
  priority = false,
  decorative = false,
  className,
}: BrandLogoProps) {
  return (
    <Image
      className={className}
      src={logoSources[variant]}
      width={width}
      height={height}
      alt={decorative ? "" : "Wallace Strategic Partners"}
      aria-hidden={decorative || undefined}
      priority={priority}
    />
  );
}


import logoSrc from "../images/logo.png";

const ASPECT_RATIO = 664 / 712;

type LogoProps = {
  className?: string;
  height?: number;
  alt?: string;
};

/**
 * Raster logo (12 KB) — the previous logo.svg was a 118 KB PNG wrapped in
 * base64, shipped inside the main JS bundle.
 */
export default function Logo({ className, height, alt = "" }: LogoProps) {
  return (
    <img
      src={logoSrc}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      height={height}
      width={height ? Math.round(height * ASPECT_RATIO) : undefined}
      draggable={false}
      className={`object-contain ${className ?? ""}`}
    />
  );
}

// TODO: Replace with actual logo asset once provided.
// The HTML design embeds the logo as a base64 PNG; no standalone logo file exists in the assets folder.

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? '#FFFFFF' : '#082553';
  const accentColor = '#F58220';

  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-bold text-xl select-none ${className}`}
      aria-label="Tibeb Technology"
    >
      {/* Placeholder SVG icon mark */}
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="6" fill={textColor} />
        <rect x="8" y="8" width="7" height="7" rx="1" fill={accentColor} />
        <rect x="17" y="8" width="7" height="7" rx="1" fill="#FFFFFF" opacity="0.7" />
        <rect x="8" y="17" width="7" height="7" rx="1" fill="#FFFFFF" opacity="0.7" />
        <rect x="17" y="17" width="7" height="7" rx="1" fill={accentColor} />
      </svg>
      <span style={{ color: textColor }}>Tibeb</span>
      <span style={{ color: accentColor }}>Technology</span>
    </span>
  );
}

export default Logo;

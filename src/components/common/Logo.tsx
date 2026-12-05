import logoImage from '../../assets/images/logo.png';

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
      <img
        src={logoImage}
        alt="Tibeb Technology logo"
        width={32}
        height={32}
        className="shrink-0"
      />
      <span style={{ color: textColor }}>Tibeb</span>
      <span style={{ color: accentColor }}>Technology</span>
    </span>
  );
}

export default Logo;

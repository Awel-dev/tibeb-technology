interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const titleColor = theme === 'dark' ? 'text-text-on-dark' : 'text-primary-navy';
  const subtitleColor = theme === 'dark' ? 'text-text-on-dark/80' : 'text-text-muted';

  return (
    <div className={`${alignClass} ${className}`}>
      <h2 className={`font-display text-2xl sm:text-3xl lg:text-4xl font-bold ${titleColor} leading-tight`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base ${subtitleColor} leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;

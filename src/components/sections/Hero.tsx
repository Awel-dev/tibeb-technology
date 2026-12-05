import Container from '../common/Container';
import logoSrc from '../../assets/images/logo.png';

export function Hero() {
  return (
    <section id="home" className="relative bg-bg-dark text-text-on-dark overflow-hidden">
      {/* Decorative Tibeb-weave geometric pattern — right edge */}
      <div
        className="absolute inset-y-0 right-0 w-1/3 opacity-10 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="tibeb-weave"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M20 0L40 20L20 40L0 20Z" stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="15" y="15" width="10" height="10" stroke="#F58220" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="200" height="400" fill="url(#tibeb-weave)" />
        </svg>
      </div>

      <Container className="relative">
        <div className="py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* ── Left column ── */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Eyebrow label */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-navy border border-white/20">
              <span className="w-2 h-2 rounded-full bg-accent-orange" aria-hidden="true" />
              <span className="text-sm font-semibold text-white/80 tracking-wide">
                Ethiopian Software &amp; Digital Engineering
              </span>
            </div>

            {/* Primary headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-text-on-dark text-balance">
              Technology with{' '}
              <span className="text-accent-orange">Wisdom.</span>
            </h1>

            {/* Supporting headline */}
            <p className="text-xl sm:text-2xl font-semibold text-text-on-dark/90 leading-snug">
              Building practical digital solutions for better business.
            </p>

            {/* Description */}
            <p className="text-base sm:text-lg text-text-on-dark/70 leading-relaxed max-w-prose">
              Tibeb Technology is an emerging Ethiopian software development company focused on
              designing and developing practical, innovative digital solutions that help businesses
              simplify operations, improve efficiency, and grow through technology.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md bg-btn-primary-bg text-btn-primary-text hover:bg-accent-orange/90 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-primary-navy transition-colors duration-200"
              >
                Let&apos;s Build Together
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-md border border-white/50 text-text-on-dark hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-navy transition-colors duration-200"
              >
                Explore Our Services
              </a>
            </div>
          </div>

          {/* ── Right column visual ── */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end" aria-hidden="true">
            {/* TODO: Replace with final hero illustration */}
            {/* Outer glow / accent ring */}
            <div
              className="absolute -inset-4 rounded-2xl bg-accent-orange/10 pointer-events-none"
              aria-hidden="true"
            />

            {/* Logo container */}
            <div className="relative w-full max-w-sm rounded-xl overflow-hidden border border-accent-orange/40 bg-secondary-navy shadow-lg">
              {/* Top accent bar */}
              <div className="h-1.5 w-full bg-accent-orange" aria-hidden="true" />

              {/* Logo centred in a generous square */}
              <div className="flex items-center justify-center p-10 sm:p-14">
                <img
                  src={logoSrc}
                  alt="Tibeb Technology logo"
                  className="w-48 sm:w-56 lg:w-64 object-contain"
                />
              </div>

              {/* Footer strip */}
              <div className="px-6 py-3 bg-primary-navy flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-text-on-dark">
                    Built in Addis Ababa
                  </span>
                  <span className="text-xs text-text-on-dark/60">
                    Practical software for East Africa
                  </span>
                </div>
                <span className="font-mono text-xs text-accent-orange shrink-0">ጥበብ</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;

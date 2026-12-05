import Container from '../common/Container';
import heroImg from '../../assets/images/hero_addis_ababa_tech_workspace.jpeg';

export function Hero() {
  return (
    <section id="home" className="relative bg-bg-dark text-text-on-dark overflow-hidden">

      {/* Decorative diamond grid — full right half background */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 opacity-[0.07] pointer-events-none"
        aria-hidden="true"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="diamond-grid"
              x="0"
              y="0"
              width="36"
              height="36"
              patternUnits="userSpaceOnUse"
            >
              <path d="M18 2L34 18L18 34L2 18Z" stroke="#FFFFFF" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect width="400" height="600" fill="url(#diamond-grid)" />
        </svg>
      </div>

      <Container className="relative">
        <div className="py-16 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Left column ── */}
          <div className="flex flex-col gap-5">

            {/* Eyebrow label */}
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full border border-white/20 bg-white/5">
              <span className="w-2 h-2 rounded-full bg-accent-orange shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium text-white/80 tracking-wide">
                Ethiopian Software &amp; Digital Engineering
              </span>
            </div>

            {/* Primary headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-text-on-dark">
              Technology{' '}
              <br />
              with{' '}
              <span className="text-accent-orange">Wisdom.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-text-on-dark/70 leading-relaxed max-w-md">
              Tibeb Technology is an Ethiopian software development company,
              building innovative digital solutions that empower businesses and drive
              sustainable growth.
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-accent-orange text-white text-sm font-semibold hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-primary-navy transition-colors duration-200"
              >
                Explore Our Services
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-full border border-white/40 text-white text-sm font-semibold hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-navy transition-colors duration-200"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* ── Right column — workspace photo card ── */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Card */}
            <div className="relative w-full max-w-[520px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Photo */}
              <img
                src={heroImg}
                alt="Modern software workspace overlooking the Addis Ababa skyline"
                className="w-full h-56 sm:h-72 lg:h-[380px] object-cover object-center"
              />

              {/* Bottom info strip */}
              <div className="bg-secondary-navy px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {/* Gear icon */}
                  <div className="w-8 h-8 rounded-full bg-accent-orange/20 flex items-center justify-center shrink-0" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-accent-orange" stroke="currentColor" strokeWidth="1.5">
                      <path d="M10 13a3 3 0 100-6 3 3 0 000 6z" />
                      <path d="M17.657 10c0-.34-.023-.675-.069-1.003l1.527-1.19a.5.5 0 00.113-.637l-1.448-2.507a.5.5 0 00-.609-.218l-1.8.722a7.47 7.47 0 00-1.73-.998l-.272-1.912A.5.5 0 0012.87 2h-2.896a.5.5 0 00-.495.429L9.21 4.37a7.47 7.47 0 00-1.73.998l-1.8-.722a.5.5 0 00-.609.218L3.624 7.37a.5.5 0 00.113.637l1.527 1.19A7.603 7.603 0 005.195 10c0 .34.023.675.069 1.003l-1.527 1.19a.5.5 0 00-.113.637l1.448 2.507a.5.5 0 00.609.218l1.8-.722c.541.384 1.12.715 1.73.998l.272 1.912c.054.248.274.429.495.429h2.896a.5.5 0 00.495-.429l.272-1.912a7.47 7.47 0 001.73-.998l1.8.722a.5.5 0 00.609-.218l1.448-2.507a.5.5 0 00-.113-.637l-1.527-1.19c.046-.328.069-.663.069-1.003z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">Built in Addis Ababa</p>
                    <p className="text-xs text-white/50 truncate">Enterprise &amp; mobile systems across East Africa</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-bold text-accent-orange">99.9% SLA</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;

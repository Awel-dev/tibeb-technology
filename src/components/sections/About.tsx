import { Lightbulb, Shield, Handshake, TrendingUp, Star } from 'lucide-react';
import Container from '../common/Container';
import teamImage from '../../assets/images/about_collaborative_engineering_team.jpeg';

const VALUES_PREVIEW = [
  { label: 'Innovation', icon: Lightbulb },
  { label: 'Trust', icon: Shield },
  { label: 'Partnership', icon: Handshake },
  { label: 'Growth', icon: TrendingUp },
  { label: 'Ethiopian Heritage', icon: Star, highlight: true },
];

export function About() {
  return (
    <section id="about" className="bg-white py-16 lg:py-24 overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left column — image ── */}
          <div className="relative w-full order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={teamImage}
                alt="Tibeb Technology team collaborating in a modern workspace"
                className="w-full h-72 sm:h-80 lg:h-[420px] object-cover object-center"
              />
            </div>
            {/* Location badge */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-primary-navy text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow">
              <span className="w-2 h-2 rounded-full bg-accent-orange shrink-0" aria-hidden="true" />
              Addis Ababa, Ethiopia
            </div>
          </div>

          {/* ── Right column — text ── */}
          <div className="flex flex-col gap-5 order-1 lg:order-2">

            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <span className="w-8 h-0.5 bg-accent-orange" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-widest text-accent-orange">
                About Tibeb Technology
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-navy leading-tight">
              Building a Smarter, More
              <br />
              Connected Ethiopia
            </h2>

            {/* Description */}
            <p className="text-base text-text-muted leading-relaxed max-w-lg">
              We are a modern Ethiopian technology company focused on developing practical and reliable
              software solutions. Our name, Tibeb (ጥበብ), represents wisdom, knowledge, and skill —
              values that guide every system we architect and deliver.
            </p>

            {/* Divider */}
            <hr className="border-gray-200" />

            {/* Values icon row */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              {VALUES_PREVIEW.map(({ label, icon: Icon, highlight }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center ${
                      highlight
                        ? 'bg-accent-orange text-white'
                        : 'bg-primary-navy text-white'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-text-primary text-center leading-tight max-w-[72px]">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-1">
              <a
                href="#values"
                className="inline-flex items-center gap-2 bg-primary-navy text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-secondary-navy focus:outline-none focus:ring-2 focus:ring-primary-navy focus:ring-offset-2 transition-colors duration-200"
              >
                More About Us
                <span aria-hidden="true">→</span>
              </a>
            </div>

          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;

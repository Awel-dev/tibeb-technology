import { Mail, Phone, MapPin, Globe, Play, Rss, Video } from 'lucide-react';
import Container from '../common/Container';
import Logo from '../common/Logo';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES_LINKS = [
  { label: 'Custom Development', href: '#services' },
  { label: 'Mobile Apps', href: '#services' },
  { label: 'Web Solutions', href: '#services' },
  { label: 'Business Systems', href: '#services' },
  { label: 'Technology Consulting', href: '#services' },
];

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn', // TODO: Replace href with actual LinkedIn URL
    href: '#',
    icon: Rss,
  },
  {
    label: 'YouTube', // TODO: Replace href with actual YouTube URL
    href: '#',
    icon: Play,
  },
  {
    label: 'Video', // TODO: Replace href with actual video platform URL
    href: '#',
    icon: Video,
  },
  {
    label: 'Website', // TODO: Replace href with actual website URL
    href: '#',
    icon: Globe,
  },
];

export function Footer() {
  return (
    <footer className="bg-primary-navy text-text-on-dark">
      <Container>
        {/* Main grid */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-white/10">

          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p className="text-sm text-text-on-dark/70 leading-relaxed max-w-xs">
              Empowering Ethiopian businesses and institutions through reliable, human-centered software solutions.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-2 mt-1">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-accent-orange flex items-center justify-center transition-colors duration-200"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-text-on-dark tracking-wide">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {QUICK_LINKS.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-on-dark/70 hover:text-accent-orange transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-text-on-dark tracking-wide">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {SERVICES_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-text-on-dark/70 hover:text-accent-orange transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Us */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-text-on-dark tracking-wide">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-3 list-none m-0 p-0">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-accent-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-sm text-text-on-dark/70">Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="text-accent-orange mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:tibeb.contact@gmail.com"
                  className="text-sm text-text-on-dark/70 hover:text-accent-orange transition-colors duration-200 break-all"
                >
                  tibeb.contact@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={15} className="text-accent-orange mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="tel:+251994579921"
                  className="text-sm text-text-on-dark/70 hover:text-accent-orange transition-colors duration-200 tabular-nums"
                >
                  +251 994 579 921
                </a>
              </li>
            </ul>
            {/* Get in Touch CTA */}
            <a
              href="#contact"
              className="mt-2 inline-flex items-center justify-center gap-2 bg-accent-orange hover:bg-orange-600 text-white text-sm font-semibold px-5 py-3 rounded-full transition-colors duration-200 self-start"
            >
              Get in Touch
              <span aria-hidden="true">→</span>
            </a>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-sm text-text-on-dark/50">
            &copy; {CURRENT_YEAR} Tibeb Technology. All rights reserved.
          </p>
          <span className="text-sm text-accent-orange font-semibold">Technology with Wisdom.</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;

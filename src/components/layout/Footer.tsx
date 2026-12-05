import { Mail, Phone, MapPin } from 'lucide-react';
import Container from '../common/Container';
import Logo from '../common/Logo';

const CURRENT_YEAR = new Date().getFullYear();

interface NavLink {
  label: string;
  href: string;
}

const QUICK_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-primary-navy text-text-on-dark">
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 border-b border-white/10">

          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p className="text-sm text-text-on-dark/70 leading-relaxed max-w-xs">
              Technology with Wisdom.
            </p>
            <p className="text-sm text-text-on-dark/60 leading-relaxed max-w-xs">
              {/* TODO: Add company description */}
              [Company description placeholder]
            </p>
            {/* TODO: Add social media links */}
          </div>

          {/* Column 2 — Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-text-on-dark uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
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

          {/* Column 3 — Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-text-on-dark uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-3 list-none m-0 p-0">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-sm text-text-on-dark/70">Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-accent-orange mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@tibebtech.com"
                  className="text-sm text-text-on-dark/70 hover:text-accent-orange transition-colors duration-200"
                >
                  info@tibebtech.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-accent-orange mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href="tel:+251912345678"
                  className="text-sm text-text-on-dark/70 hover:text-accent-orange transition-colors duration-200 tabular-nums"
                >
                  +251 912 345 678
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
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

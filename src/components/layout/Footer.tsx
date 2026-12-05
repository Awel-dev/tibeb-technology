import { Container } from '../common/Container';
import { Logo } from '../common/Logo';

const FOOTER_COLUMNS = [
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Services', href: '#services' },
      { label: 'Approach', href: '#approach' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Contact', href: '#contact' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-dark text-text-on-dark">
      <Container>
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-4 text-sm text-text-on-dark/70 leading-relaxed max-w-sm">
              Technology with Wisdom.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-text-on-dark uppercase tracking-wider mb-4">
                {col.heading}
              </h3>
              <ul className="space-y-2 list-none m-0 p-0">
                {col.links.map((link) => (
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
          ))}
        </div>

        {/* Copyright bar */}
        <div className="border-t border-white/10 py-6">
          <p className="text-sm text-text-on-dark/50">
            &copy; {year} Tibeb Technology. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Container from '../common/Container';
import Logo from '../common/Logo';

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrolled = window.scrollY > 0;
      setIsScrolled(scrolled);
      if (scrolled && isOpen) {
        setIsOpen(false);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  function handleNavClick() {
    setIsOpen(false);
  }

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${
        isScrolled ? 'shadow-md' : 'shadow-sm border-b border-border-default'
      }`}
    >
      <Container>
        <div className="h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" aria-label="Tibeb Technology — Home" className="shrink-0">
            <Logo variant="dark" />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-primary-navy hover:text-accent-orange transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center justify-center px-6 py-3 text-base font-semibold bg-btn-primary-bg text-btn-primary-text rounded-md hover:bg-accent-orange/90 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 transition-colors duration-200"
            >
              Get in Touch
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              className="lg:hidden p-2 rounded-md text-primary-navy hover:bg-light-bg transition-colors duration-200"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile nav panel */}
      {isOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-border-default bg-white overflow-hidden"
        >
          <Container>
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col py-4 gap-1 list-none m-0 p-0">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex items-center min-h-[44px] py-2.5 text-base font-medium text-primary-navy hover:text-accent-orange transition-colors duration-200"
                      onClick={handleNavClick}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="pt-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center w-full px-6 py-3 text-base font-semibold bg-btn-primary-bg text-btn-primary-text rounded-md hover:bg-accent-orange/90 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 transition-colors duration-200"
                    onClick={handleNavClick}
                  >
                    Get in Touch
                  </a>
                </li>
              </ul>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}

export default Header;

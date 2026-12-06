import { Code2, Smartphone, Globe, LayoutDashboard, GitMerge, MessageSquare } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Container from '../common/Container';
import { services } from '../../data/services';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  Globe,
  LayoutDashboard,
  GitMerge,
  MessageSquare,
};

export function Services() {
  return (
    <section id="services" className="bg-bg-alt py-16 lg:py-24 overflow-hidden">
      <Container>

        {/* Section header */}
        <div className="mb-10 max-w-xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-0.5 bg-accent-orange" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent-orange">
              Our Services
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-navy leading-tight mb-4">
            Innovative Solutions
            <br />
            for a Digital Ethiopia
          </h2>
          <p className="text-base text-text-muted leading-relaxed">
            We develop{' '}
            <span className="text-accent-orange font-medium">
              high-quality, maintainable software solutions
            </span>{' '}
            tailored to your organization's operational goals.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.iconName];
            // First row cards get the orange top border treatment to match the design
            const isTopRow = index < 3;
            return (
              <div
                key={service.id}
                className={`bg-white rounded-xl flex flex-col h-full p-5 sm:p-6 transition-all duration-200 hover:shadow-md hover:border-accent-orange group ${
                  isTopRow ? 'border border-gray-200 border-t-[3px] border-t-accent-orange' : 'border border-gray-200'
                }`}
              >
                {/* Icon + title row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary-navy flex items-center justify-center shrink-0 group-hover:bg-accent-orange transition-colors duration-200">
                    {IconComponent && (
                      <IconComponent size={18} className="text-white" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-primary-navy leading-snug">
                    {service.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-text-muted leading-relaxed flex-1">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

      </Container>
    </section>
  );
}

export default Services;

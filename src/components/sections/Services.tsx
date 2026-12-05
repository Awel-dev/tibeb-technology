import { Code2, Smartphone, LayoutDashboard, Globe, Zap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { services } from '../../data/services';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Smartphone,
  LayoutDashboard,
  Globe,
  Zap,
};

export function Services() {
  return (
    <section id="services" className="bg-bg-alt py-section overflow-hidden">
      <Container>
        <SectionHeading
          title="Our Services"
          subtitle="Practical digital solutions built around your business needs."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {services.map((service) => {
            const IconComponent = iconMap[service.iconName];
            return (
              <div
                key={service.id}
                className="bg-bg-page rounded-lg shadow p-6 flex flex-col transition-shadow duration-200 hover:shadow-lg"
              >
                {IconComponent && (
                  <IconComponent className="w-8 h-8 text-accent-orange mb-4" aria-hidden="true" />
                )}
                <h3 className="text-xl font-semibold text-primary-navy mb-2">{service.title}</h3>
                <p className="text-text-muted flex-1">{service.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Services;

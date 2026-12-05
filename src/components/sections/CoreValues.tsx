import { Brain, Lightbulb, Handshake, TrendingUp, Star, Shield } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { values } from '../../data/values';

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Lightbulb,
  Handshake,
  TrendingUp,
  Star,
  Shield,
};

export function CoreValues() {
  return (
    <section id="values" className="bg-bg-dark py-section overflow-hidden">
      <Container>
        <SectionHeading
          title="Our Guiding Principles"
          subtitle="The values that shape how we work and what we build."
          theme="dark"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {values.map((value) => {
            const IconComponent = iconMap[value.iconName];
            return (
              <div
                key={value.id}
                className="bg-secondary-navy rounded-lg p-6 flex flex-col border border-white/10 hover:border-accent-orange/50 transition-colors duration-200"
              >
                {IconComponent && (
                  <IconComponent className="w-8 h-8 text-accent-orange mb-4" aria-hidden="true" />
                )}
                <h3 className="text-xl font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-white/75">{value.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default CoreValues;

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
    <section id="values" className="bg-bg-dark py-16 lg:py-24 overflow-hidden">
      <Container>
        <SectionHeading
          title="Our Guiding Principles"
          subtitle="The values that shape how we work and what we build."
          theme="dark"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-10">
          {values.map((value) => {
            const IconComponent = iconMap[value.iconName];
            return (
              <div
                key={value.id}
                className="bg-secondary-navy rounded-lg p-5 sm:p-6 flex flex-col h-full border border-white/10 hover:border-accent-orange/50 transition-colors duration-200"
              >
                {IconComponent && (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-white/10 flex items-center justify-center mb-4 shrink-0">
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-accent-orange" aria-hidden="true" />
                  </div>
                )}
                <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{value.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default CoreValues;

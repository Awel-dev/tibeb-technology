import { Search, Wrench, Users, Clock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    id: 'problem-first',
    icon: Search,
    title: 'Problem-First Thinking',
    description: 'We understand the business problem before selecting a technical solution.',
  },
  {
    id: 'practical',
    icon: Wrench,
    title: 'Practical Solutions',
    description: 'We focus on useful software that addresses real operational needs.',
  },
  {
    id: 'collaborative',
    icon: Users,
    title: 'Collaborative Development',
    description: 'We work with clients and incorporate feedback throughout development.',
  },
  {
    id: 'long-term',
    icon: Clock,
    title: 'Long-Term Thinking',
    description:
      'We value maintainability, reliability, and solutions that can evolve with your business.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-bg-page py-16 lg:py-24 overflow-hidden">
      <Container>
        <SectionHeading title="Why Choose Tibeb Technology" />

        <p className="mt-4 text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl">
          We focus on building software that actually works for your business — practical,
          maintainable, and built with care.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-10">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div key={feature.id} className="bg-bg-alt rounded-lg p-5 sm:p-6 flex gap-4 items-start h-full">
                <div
                  className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-accent-orange/10 rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-accent-orange" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-primary-navy mb-1">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-text-muted">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;

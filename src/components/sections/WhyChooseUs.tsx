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
    <section id="why-us" className="bg-bg-page py-section overflow-hidden">
      <Container>
        <SectionHeading title="Why Choose Tibeb Technology" />

        <p className="mt-4 text-base text-text-muted leading-relaxed max-w-2xl">
          We focus on building software that actually works for your business — practical,
          maintainable, and built with care.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div key={feature.id} className="bg-bg-alt rounded-lg p-6 flex gap-4 items-start">
                <div
                  className="flex-shrink-0 w-12 h-12 bg-accent-orange/10 rounded-full flex items-center justify-center"
                  aria-hidden="true"
                >
                  <IconComponent className="w-6 h-6 text-accent-orange" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary-navy mb-1">{feature.title}</h3>
                  <p className="text-text-muted">{feature.description}</p>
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

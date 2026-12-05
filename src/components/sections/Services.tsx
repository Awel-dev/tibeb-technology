import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

export function Services() {
  return (
    <section id="services" className="bg-bg-alt py-section">
      <Container>
        <SectionHeading
          title="Our Services"
          subtitle="Section content coming in Phase 3."
          align="center"
        />
        <p className="mt-6 text-sm text-text-muted font-mono text-center">[Services section — Phase 3]</p>
      </Container>
    </section>
  );
}

export default Services;

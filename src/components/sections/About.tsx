import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

export function About() {
  return (
    <section id="about" className="bg-bg-page py-section">
      <Container>
        <SectionHeading
          title="About Tibeb Technology"
          subtitle="Section content coming in Phase 3."
        />
        <p className="mt-6 text-sm text-text-muted font-mono">[About section — Phase 3]</p>
      </Container>
    </section>
  );
}

export default About;

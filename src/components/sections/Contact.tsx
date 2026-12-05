import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

export function Contact() {
  return (
    <section id="contact" className="bg-bg-dark py-section">
      <Container>
        <SectionHeading
          title="Contact Us"
          subtitle="Section content coming in Phase 3."
          align="center"
          theme="dark"
        />
        <p className="mt-6 text-sm text-text-on-dark/50 font-mono text-center">[Contact section — Phase 3]</p>
      </Container>
    </section>
  );
}

export default Contact;

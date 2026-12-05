import { Container } from '../common/Container';

export function Hero() {
  return (
    <section id="home" className="bg-bg-dark py-section">
      <Container>
        <p className="text-text-on-dark/50 text-sm font-mono">[Hero section — Phase 3]</p>
        <h1 className="font-display text-5xl font-bold text-text-on-dark mt-2">
          Hero Placeholder
        </h1>
      </Container>
    </section>
  );
}

export default Hero;

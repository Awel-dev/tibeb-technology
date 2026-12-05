import React from 'react';
import Container from '../common/Container';

const ContactCTA: React.FC = () => {
  return (
    <section id="contact-cta" className="bg-bg-dark py-16 lg:py-24">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-on-dark leading-tight mb-6">
            Let&apos;s Build Something Meaningful.
          </h2>
          <p className="text-text-on-dark/80 text-sm sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Whether you are looking to improve an existing process or create a new digital product,
            Tibeb Technology welcomes conversations about practical ways technology can support your
            business.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center w-full sm:w-auto bg-btn-primary-bg text-btn-primary-text px-8 py-4 rounded-lg font-semibold text-base sm:text-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-bg-dark transition-opacity"
          >
            Start a Conversation
          </a>
        </div>
      </Container>
    </section>
  );
};

export default ContactCTA;

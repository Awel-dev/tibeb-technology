import { Search, Lightbulb, Hammer, Rocket, HeartHandshake } from 'lucide-react';
import Container from '../common/Container';

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Understand First',
    description:
      'We start by listening. Before writing a single line of code, we invest time in understanding your business, your operations, and the problem you actually need solved — not the problem we assume you have.',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Design with Purpose',
    description:
      'We map the solution to your workflow, not the other way around. Every architecture decision, interface choice, and data structure is driven by what makes your team\'s day easier and your business more reliable.',
  },
  {
    number: '03',
    icon: Hammer,
    title: 'Build Iteratively',
    description:
      'We develop in focused cycles, sharing progress early and often. You see real, working software — not slide decks — and your feedback shapes each iteration before we move forward.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Deliver with Confidence',
    description:
      'We ship stable, tested software. Before anything reaches your users, it passes through structured testing, performance review, and a deployment process designed to minimize disruption.',
  },
  {
    number: '05',
    icon: HeartHandshake,
    title: 'Stay in Partnership',
    description:
      'Delivery is not the end. We maintain the systems we build, respond to evolving needs, and treat every engagement as a long-term relationship — not a closed contract.',
  },
];

export function Approach() {
  return (
    <section id="approach" className="bg-primary-navy py-16 lg:py-24 overflow-hidden relative">

      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" aria-hidden="true">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="approach-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#ffffff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#approach-dots)" />
        </svg>
      </div>

      <Container className="relative">

        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-0.5 bg-accent-orange" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent-orange">
              How We Work
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
            Our Approach to
            <br />
            <span className="text-accent-orange">Building Software</span>
          </h2>
          <p className="text-base text-white/60 leading-relaxed">
            We follow a disciplined, collaborative process that keeps your business goals at
            the center of every technical decision — from the first conversation to long after launch.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">

          {/* Vertical connector line — desktop */}
          <div
            className="hidden lg:block absolute left-[28px] top-10 bottom-10 w-px bg-white/10"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-0">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === STEPS.length - 1;
              return (
                <div
                  key={step.number}
                  className={`relative grid grid-cols-1 lg:grid-cols-[56px_1fr] gap-6 lg:gap-10 ${
                    isLast ? '' : 'pb-10'
                  }`}
                >
                  {/* Step indicator */}
                  <div className="flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-0">
                    <div className="relative z-10 w-14 h-14 rounded-full bg-secondary-navy border-2 border-white/10 flex items-center justify-center shrink-0 group-hover:border-accent-orange transition-colors">
                      <Icon size={22} className="text-accent-orange" aria-hidden="true" />
                    </div>
                    {/* Mobile step number */}
                    <span className="lg:hidden text-4xl font-black text-white/10 leading-none select-none">
                      {step.number}
                    </span>
                  </div>

                  {/* Content card */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-6 lg:p-8 hover:bg-white/8 hover:border-accent-orange/30 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {step.title}
                      </h3>
                      <span className="text-3xl font-black text-white/8 leading-none select-none shrink-0 hidden sm:block">
                        {step.number}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom callout */}
        <div className="mt-14 border-t border-white/10 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-lg">
            <p className="text-base font-semibold text-white mb-1">
              Ready to start a conversation?
            </p>
            <p className="text-sm text-white/50">
              Tell us about your project and we'll walk you through how our process fits your needs.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-accent-orange text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-primary-navy transition-colors duration-200 shrink-0"
          >
            Let's Talk
            <span aria-hidden="true">→</span>
          </a>
        </div>

      </Container>
    </section>
  );
}

export default Approach;

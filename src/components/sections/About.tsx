import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import teamImage from '../../assets/images/about_collaborative_engineering_team.jpeg';

export function About() {
  return (
    <section id="about" className="bg-bg-page py-section overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column — text content */}
          <div className="flex flex-col gap-6">
            <SectionHeading title="About Tibeb Technology" />

            <p className="text-base text-text-muted leading-relaxed">
              Tibeb Technology is an emerging Ethiopian software development company. We focus on
              designing and building practical, innovative digital solutions that help businesses
              manage their work more effectively.
            </p>

            {/* Name meaning callout */}
            <div className="border-l-4 border-accent-orange bg-bg-alt p-4 rounded">
              <p className="text-base text-text-muted leading-relaxed">
                Our name, <strong className="text-primary-navy font-semibold">Tibeb (ጥበብ)</strong>,
                represents wisdom, knowledge and skill. It reflects the idea behind our work:
                applying thoughtful problem-solving and technology to real business needs.
              </p>
            </div>

            {/* Mission */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-orange mb-2">
                Our Mission
              </p>
              <p className="text-lg italic text-primary-navy leading-relaxed">
                To build innovative software solutions that empower businesses and create a smarter,
                more connected Ethiopia.
              </p>
            </div>
          </div>

          {/* Right column — image */}
          <div className="w-full">
            <img
              src={teamImage}
              alt="Tibeb Technology collaborative engineering team"
              className="w-full h-auto rounded-lg shadow-md object-cover lg:max-h-[480px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;

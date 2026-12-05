import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { CoreValues } from './components/sections/CoreValues';
import { Approach } from './components/sections/Approach';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import ContactCTA from './components/sections/ContactCTA';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bg-page">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <CoreValues />
        <WhyChooseUs />
        <Approach />
        <ContactCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

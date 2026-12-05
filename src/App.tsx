import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Services } from './components/sections/Services';
import { Approach } from './components/sections/Approach';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Contact } from './components/sections/Contact';

function App() {
  return (
    <div className="min-h-screen bg-bg-page font-sans text-text-primary">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Approach />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

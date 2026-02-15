import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <TrustedBy />
      <Services />
      <Menu />
      <Gallery />
      <Pricing />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

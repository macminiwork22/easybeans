import Hero from '@/components/Hero';
import Menu from '@/components/Menu';
import Story from '@/components/Story';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import Footer from '@/components/Footer';
import Nav from '@/components/Nav';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Menu />
      <Story />
      <Gallery />
      <Testimonials />
      <Location />
      <Footer />
    </>
  );
}

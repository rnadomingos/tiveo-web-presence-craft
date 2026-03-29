
import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Values from '../components/Values';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

const Index = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header onContactClick={() => setContactOpen(true)} />
      <main>
        <Hero />
        <About />
        <Values />
        <Services />
        <CallToAction onContactClick={() => setContactOpen(true)} />
      </main>
      <Footer />
      <ContactModal open={contactOpen} onOpenChange={setContactOpen} />
    </div>
  );
};

export default Index;

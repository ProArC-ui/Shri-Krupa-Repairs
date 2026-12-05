import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { OnSiteRepair } from '../components/OnSiteRepair';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Gallery } from '../components/Gallery';
import { RepairForm } from '../components/RepairForm';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function Home() {
  const [selectedMachine, setSelectedMachine] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#101214] text-[#F5F5F5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#FF6B1A] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#101214]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services onSelectService={(machine) => setSelectedMachine(machine)} />
        <OnSiteRepair />
        <WhyChooseUs />
        <Gallery />
        <RepairForm preselectedMachine={selectedMachine} />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

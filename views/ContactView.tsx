
import React from 'react';
import ContactSection from '../components/ContactSection';

const ContactView: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 bg-white min-h-screen pt-12 pb-24">
      <header className="py-20 px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-display font-medium text-primary mb-6">Let's <span className="italic text-secondary">Connect</span>.</h1>
        <p className="max-w-xl mx-auto text-zinc-500 font-medium">
          Whether you're a global importer or a local cooperative, we're ready to discuss how we can grow together.
        </p>
      </header>
      <ContactSection />
      
      <div className="max-w-7xl mx-auto px-6 mt-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div className="space-y-2">
            <div className="font-bold text-primary uppercase text-xs tracking-widest">Lagos Office</div>
            <p className="text-zinc-500 text-sm">Victoria Island, Lagos, Nigeria</p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-primary uppercase text-xs tracking-widest">London HQ</div>
            <p className="text-zinc-500 text-sm">Mayfair, London, UK</p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-primary uppercase text-xs tracking-widest">Trade Desk</div>
            <p className="text-zinc-500 text-sm">Mon - Fri: 8am - 6pm GMT</p>
          </div>
          <div className="space-y-2">
            <div className="font-bold text-primary uppercase text-xs tracking-widest">Compliance</div>
            <p className="text-zinc-500 text-sm">quality@africsource.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactView;

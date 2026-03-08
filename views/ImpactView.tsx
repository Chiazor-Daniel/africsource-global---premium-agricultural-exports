import React from 'react';
import Sustainability from '../components/Sustainability';
import FeatureBanner from '../components/FeatureBanner';
import { OpenQuoteOptions } from '../App';

interface ImpactViewProps {
  openQuoteModal?: (opts?: OpenQuoteOptions) => void;
}

const ImpactView: React.FC<ImpactViewProps> = ({ openQuoteModal }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="bg-primary text-white py-32 px-6 text-center space-y-8">
        <div className="text-accent text-xs font-bold uppercase tracking-[0.5em]">Global Responsibility</div>
        <h1 className="text-6xl md:text-9xl font-display font-medium tracking-tighter leading-none">The <span className="italic text-secondary">Green</span> <br />Mandate.</h1>
        <p className="max-w-2xl mx-auto text-white/70 text-lg font-light leading-relaxed">
          At AfricSource, we believe in a symbiotic relationship between commerce and nature. Every export is a testament to our commitment to rural prosperity.
        </p>
      </header>

      <Sustainability />
      <FeatureBanner openQuoteModal={openQuoteModal} />

      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20">
          <div className="space-y-6">
            <h3 className="text-4xl font-display font-medium text-primary">Carbon Neutral Supply Chain</h3>
            <p className="text-zinc-600 leading-relaxed font-medium">
              We are actively working towards full carbon neutrality in our logistics. By optimizing shipping routes and supporting local reforestation, we ensure Africa stays green for generations.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-4xl font-display font-medium text-primary">Zero-Child Labor Guarantee</h3>
            <p className="text-zinc-600 leading-relaxed font-medium">
              We operate a strict zero-tolerance policy. Our farm-gate monitoring systems ensure that every product we trade is produced ethically and supports the education of the next generation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ImpactView;


import React from 'react';
import { assets } from '../constants/assets';
import { ViewType, OpenQuoteOptions } from '../App';

interface FeatureBannerProps {
  setView?: (view: ViewType) => void;
  openQuoteModal?: (opts?: OpenQuoteOptions) => void;
}

const FeatureBanner: React.FC<FeatureBannerProps> = ({ setView, openQuoteModal }) => {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="bg-primary rounded-[4rem] p-12 md:p-24 flex flex-col md:flex-row items-center gap-16 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

          <div className="w-full md:w-1/2 space-y-8 relative z-10 text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-white/20">
              Community & Growth
            </div>
            <h2 className="text-4xl md:text-7xl font-display font-medium leading-tight">
              Rooted in <br />
              <span className="italic text-accent">Excellence</span>.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed font-light">
              We empower over 15,000 farmers across West Africa, ensuring premium quality harvests through sustainable farming education and fair compensation.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => openQuoteModal?.({ mode: 'trade-desk' })}
                className="btn-primary h-16 bg-accent text-primary border-none px-10 text-lg hover:bg-accent/90 shadow-xl transition-transform hover:scale-105"
              >
                Join Our Network
                <span className="material-icons-round">volunteer_activism</span>
              </button>
              <button
                onClick={() => setView?.('impact')}
                className="h-16 px-8 rounded-full border-2 border-white/30 text-white font-bold text-sm uppercase tracking-widest hover:bg-white/10 hover:border-white transition-all"
              >
                Our Impact
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative z-10">
            <div className="relative animate-float">
              <img
                src={assets.people.farmer2}
                alt="Farmer smiling"
                className="rounded-[3rem] shadow-2xl relative z-10 border-8 border-white/10"
              />
              <div className="absolute -bottom-10 -right-6 bg-secondary p-8 rounded-3xl shadow-2xl max-w-[180px] border border-white/20 backdrop-blur-md">
                <div className="text-3xl font-display font-bold text-primary">100%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Traceable Source</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureBanner;

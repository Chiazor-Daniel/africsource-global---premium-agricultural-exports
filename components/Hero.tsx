
import React from 'react';
import { assets } from '../constants/assets';
import { ViewType, OpenQuoteOptions } from '../App';

interface HeroProps {
  setView: (view: ViewType) => void;
  openQuoteModal: (opts?: OpenQuoteOptions) => void;
}

const Hero: React.FC<HeroProps> = ({ setView, openQuoteModal }) => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {assets.hero.video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={assets.hero.landscape}
            className="w-full h-full object-cover"
          >
            <source src={assets.hero.video} type="video/mp4" />
            <img src={assets.hero.landscape} alt="African farm landscape" className="w-full h-full object-cover" />
          </video>
        ) : (
          <img
            src={assets.hero.landscape}
            alt="African farm landscape"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/30 to-transparent"></div>

        {/* Organic Bottom Curve */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-canvas translate-y-12 rounded-[100%] scale-x-110 z-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 bg-accent rounded-full"></span>
            Global Export Excellence
          </div>

          <h1 className="text-7xl md:text-9xl font-display font-medium text-white leading-[0.85] tracking-tighter">
            Nature's <br />
            <span className="text-secondary italic">Premium</span>.
          </h1>

          <p className="text-xl md:text-2xl text-white/90 max-w-lg leading-relaxed font-light">
            Direct export of hibiscus, sesame seed, palm kernel derivatives, coconut products and premium mango through verified African supply networks.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => setView('products')}
              className="btn-primary text-lg px-12 h-16 bg-accent text-primary border-none hover:bg-accent/90 transition-all hover:scale-105 shadow-xl"
            >
              Our Products
              <span className="material-icons-round">east</span>
            </button>
            <button
              onClick={() => openQuoteModal({ mode: 'trade-desk' })}
              className="h-16 px-10 rounded-full border-2 border-white/40 text-white font-bold text-sm uppercase tracking-widest hover:bg-white/10 hover:border-white transition-all"
            >
              Partner With Us
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="material-icons-round">expand_more</span>
      </div>
    </section>
  );
};

export default Hero;

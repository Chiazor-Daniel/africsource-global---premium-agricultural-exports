
import React from 'react';
import { assets } from '../constants/assets';

const Sustainability: React.FC = () => {
  return (
    <section id="impact" className="py-32 px-6 bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <img 
          src={assets.environment.lush} 
          className="w-full h-full object-cover" 
          alt="Lush fields" 
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="text-accent text-xs font-bold uppercase tracking-[0.4em]">Environmental Impact</div>
            <h2 className="text-5xl md:text-8xl font-display font-medium leading-[0.9] tracking-tighter">
              Nurturing <br />
              <span className="text-secondary italic">Tomorrow</span>.
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-10">
            <div className="space-y-4 group">
              <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">psychology_alt</span>
              </div>
              <h4 className="text-xl font-display font-medium">Farmer Education</h4>
              <p className="text-white/60 text-sm leading-relaxed">Providing training in regenerative techniques and climate-smart agriculture to ensure crop longevity.</p>
            </div>
            
            <div className="space-y-4 group">
              <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">filter_vintage</span>
              </div>
              <h4 className="text-xl font-display font-medium">Biodiversity</h4>
              <p className="text-white/60 text-sm leading-relaxed">Promoting polyculture systems that protect local ecosystems and enhance soil nutrients naturally.</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="organic-blob bg-accent/20 absolute -inset-10 blur-3xl animate-pulse"></div>
          <div className="rounded-[5rem] overflow-hidden shadow-2xl relative animate-float">
            <img 
              src={assets.environment.soil} 
              alt="Hands in the soil" 
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/80 rounded-full flex items-center justify-center text-primary rotate-12 backdrop-blur-sm">
             <div className="text-center font-bold uppercase text-[10px] tracking-widest leading-tight">
               Verified<br/>Sustainable<br/>Practice
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;

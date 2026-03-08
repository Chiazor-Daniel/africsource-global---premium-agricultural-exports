
import React from 'react';
import TeamSection from '../components/TeamSection';

const TeamView: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 bg-canvas min-h-screen">
       <header className="py-32 px-6 text-center space-y-6">
        <h1 className="text-6xl md:text-8xl font-display font-medium text-primary leading-tight">Meet the <br/><span className="italic text-secondary">Stewards</span>.</h1>
        <p className="max-w-2xl mx-auto text-zinc-500 text-lg font-medium leading-relaxed">
          Our leadership combines decades of international logistics expertise with deep-rooted local agricultural knowledge.
        </p>
      </header>
      <TeamSection />
      
      <section className="py-32 px-6 bg-primary text-white">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <h2 className="text-5xl font-display font-medium">Our Governance Values</h2>
          <div className="grid md:grid-cols-3 gap-16">
            <div className="space-y-4 p-8 bg-white/5 rounded-[3rem] border border-white/10">
              <span className="material-icons-round text-secondary text-5xl">verified_user</span>
              <h4 className="text-2xl font-display font-medium">Absolute Transparency</h4>
              <p className="text-white/60">Open-book trade policies for all our long-term partners.</p>
            </div>
            <div className="space-y-4 p-8 bg-white/5 rounded-[3rem] border border-white/10">
              <span className="material-icons-round text-secondary text-5xl">diversity_3</span>
              <h4 className="text-2xl font-display font-medium">Community First</h4>
              <p className="text-white/60">Profits are reinvested into farm-gate infrastructure.</p>
            </div>
            <div className="space-y-4 p-8 bg-white/5 rounded-[3rem] border border-white/10">
              <span className="material-icons-round text-secondary text-5xl">balance</span>
              <h4 className="text-2xl font-display font-medium">Ethical Arbitrage</h4>
              <p className="text-white/60">Fair pricing that respects both the market and the farmer.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamView;

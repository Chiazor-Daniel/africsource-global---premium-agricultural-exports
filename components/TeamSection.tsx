
import React from 'react';
import { assets } from '../constants/assets';

const TeamSection: React.FC = () => {
  const team = [
    {
      name: 'Isaac Martins',
      role: 'Founding CEO',
      img: assets.people.ceo
    },
    {
      name: 'Oluwatobi Falegan',
      role: 'Strategy & Ops',
      img: assets.people.ops
    },
    {
      name: 'Sarah Amadi',
      role: 'Quality Director',
      img: assets.people.quality
    }
  ];

  return (
    <section id="team" className="py-32 px-6 bg-canvas">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-24 gap-8 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-secondary text-xs font-bold uppercase tracking-[0.4em]">Our Core Team</h2>
            <h3 className="text-5xl md:text-6xl font-display font-medium text-primary">Decades of Expertise.</h3>
          </div>
          <p className="text-zinc-500 max-w-sm font-medium italic">
            "A supply chain is only as strong as the integrity of those managing it."
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
          {team.map((member, idx) => (
            <div key={idx} className="group text-center">
              <div className="relative mb-10 mx-auto max-w-[280px]">
                <div className="absolute -inset-4 bg-primary/5 organic-blob -z-10 group-hover:rotate-12 transition-transform duration-700"></div>
                <div className="rounded-[3.5rem] overflow-hidden aspect-[4/5] shadow-xl relative animate-in fade-in zoom-in duration-700">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
              </div>
              <h4 className="text-2xl font-display font-medium text-zinc-900 mb-1">{member.name}</h4>
              <p className="text-secondary font-bold text-xs uppercase tracking-widest">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

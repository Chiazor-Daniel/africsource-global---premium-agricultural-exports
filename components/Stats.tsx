
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Tons Exported', value: '25K+' },
    { label: 'Smallholders', value: '15,000' },
    { label: 'Global Ports', value: '45+' },
    { label: 'Compliance', value: 'ISO-22K' },
  ];

  return (
    <section className="py-20 bg-white border-b border-zinc-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-2 group">
              <div className="text-5xl font-display font-bold text-primary transition-colors group-hover:text-secondary">{stat.value}</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

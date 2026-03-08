
import React from 'react';
import { ViewType, OpenQuoteOptions } from '../App';

interface CommodityIntelligenceProps {
    setView: (view: ViewType) => void;
    openQuoteModal: (opts?: OpenQuoteOptions) => void;
}

const intelligenceCards = [
    {
        icon: 'bar_chart',
        tag: 'Market Trends',
        title: 'Global Sesame Demand Trends',
        body: 'Rising global demand driven by health food sectors in Europe and East Asia. Machine-cleaned grades commanding premium premiums in food processing markets.',
        accent: 'bg-secondary/10 text-secondary',
        iconBg: 'bg-secondary',
    },
    {
        icon: 'wb_sunny',
        tag: 'Seasonal Outlook',
        title: 'Hibiscus Seasonal Supply Outlook',
        body: 'Peak harvest windows aligned to West African dry season. Sudan and Nigeria remain dominant suppliers. Sun-drying quality highly correlated with early extraction windows.',
        accent: 'bg-accent/10 text-amber-700',
        iconBg: 'bg-accent',
    },
    {
        icon: 'show_chart',
        tag: 'Market Movement',
        title: 'Coconut Oil Market Movement',
        body: 'Cold pressed grades gaining share in cosmetic and nutraceutical segments. Refined PKO pricing pressured by palm oil indices. Private label demand up 18% YoY.',
        accent: 'bg-primary/10 text-primary',
        iconBg: 'bg-primary',
    },
    {
        icon: 'flight_takeoff',
        tag: 'Export Window',
        title: 'West African Mango Export Window',
        body: 'April–July is the critical airfreight window to European markets. Sea freight programmes activated in May for bulk volumes to Middle East and Southeast Asia.',
        accent: 'bg-emerald-50 text-emerald-700',
        iconBg: 'bg-emerald-600',
    },
];

const CommodityIntelligence: React.FC<CommodityIntelligenceProps> = ({ setView, openQuoteModal }) => {
    return (
        <section className="py-32 px-6 bg-canvas">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="space-y-4">
                        <div className="text-secondary text-xs font-bold uppercase tracking-[0.4em]">Market Intelligence</div>
                        <h2 className="text-5xl md:text-6xl font-display font-medium text-primary leading-tight">
                            Commodity <br />
                            <span className="italic text-secondary">Intelligence</span>.
                        </h2>
                    </div>
                    <p className="text-zinc-500 max-w-sm font-medium leading-relaxed">
                        Stay ahead of global commodity movements with AfricSource's real-time market signals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {intelligenceCards.map((card, i) => (
                        <div
                            key={i}
                            className="group bg-white rounded-[2.5rem] p-10 border border-zinc-100 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1 relative overflow-hidden"
                        >
                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 bg-secondary group-hover:opacity-30 transition-opacity duration-500" />

                            <div className="flex items-start gap-6">
                                <div className={`w-14 h-14 ${card.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transition-transform group-hover:scale-110 duration-300`}>
                                    <span className="material-icons-round text-white text-2xl">{card.icon}</span>
                                </div>
                                <div className="space-y-3 flex-grow">
                                    <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${card.accent}`}>
                                        {card.tag}
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-display font-medium text-primary leading-tight">
                                        {card.title}
                                    </h3>
                                    <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                                        {card.body}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 flex items-center justify-between">
                                <button
                                    onClick={() => openQuoteModal({ mode: 'trade-desk' })}
                                    className="text-primary font-bold text-sm flex items-center gap-2 group/btn hover:gap-4 transition-all"
                                >
                                    Talk to Our Trade Desk
                                    <span className="material-icons-round text-lg group-hover/btn:translate-x-1 transition-transform">east</span>
                                </button>
                                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                                    <span className="material-icons-round text-sm">bookmark_border</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommodityIntelligence;

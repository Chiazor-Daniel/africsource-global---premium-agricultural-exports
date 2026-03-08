
import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import ProductGrid from '../components/ProductGrid';
import FeatureBanner from '../components/FeatureBanner';
import Sustainability from '../components/Sustainability';
import ImageCTA from '../components/ImageCTA';
import CommodityIntelligence from '../components/CommodityIntelligence';
import { assets } from '../constants/assets';
import { ViewType, OpenQuoteOptions } from '../App';
import { ProductDetail } from './ProductDetailView';

interface HomeViewProps {
  setView: (view: ViewType) => void;
  openProduct: (product: ProductDetail) => void;
  openQuoteModal: (opts?: OpenQuoteOptions) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView, openProduct, openQuoteModal }) => {
  return (
    <div className="animate-in fade-in duration-700">
      <Hero setView={setView} openQuoteModal={openQuoteModal} />
      <Stats />

      <div className="py-20 text-center">
        <h2 className="text-secondary text-xs font-bold uppercase tracking-[0.4em] mb-4">🌱 Signature Export Commodities</h2>
        <h3 className="text-4xl md:text-6xl font-display font-medium text-primary mb-2">Focused Sourcing. <span className="italic text-secondary">Verified Quality.</span></h3>
        <p className="text-zinc-400 font-medium mb-12 text-sm">Click any commodity to explore specs, grades & ordering details.</p>
        <ProductGrid openProduct={openProduct} />
        <button onClick={() => setView('products')} className="btn-secondary mx-auto mt-12 px-12">
          View All Products
          <span className="material-icons-round">east</span>
        </button>
      </div>

      <ImageCTA
        title="Direct From The Field"
        subtitle="Our farmers are our partners. By working directly with rural cooperatives, we ensure that every shipment is harvested with precision and pride."
        image={assets.people.farmer1}
        reversed={false}
        tag="Ethical Sourcing"
        onAction={() => setView('impact')}
        actionLabel="Our Impact"
      />

      <CommodityIntelligence setView={setView} openQuoteModal={openQuoteModal} />

      <Sustainability />

      <ImageCTA
        title="Global Logistics Excellence"
        subtitle="From the lush plantations of Africa to your factory gate, our logistics chain is optimized for freshness, speed, and reliability."
        image={assets.environment.logistics}
        reversed={true}
        tag="Supply Chain"
        onAction={() => openQuoteModal({ mode: 'trade-desk' })}
        actionLabel="Start a Shipment"
      />

      <FeatureBanner setView={setView} openQuoteModal={openQuoteModal} />
    </div>
  );
};

export default HomeView;

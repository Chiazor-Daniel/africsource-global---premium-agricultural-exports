
import React from 'react';
import { allProducts, ProductDetail } from './ProductDetailView';
import { ViewType, OpenQuoteOptions } from '../App';

interface ProductsViewProps {
  setView: (view: ViewType) => void;
  openProduct: (product: ProductDetail) => void;
  openQuoteModal: (opts?: OpenQuoteOptions) => void;
}

const ProductsView: React.FC<ProductsViewProps> = ({ setView, openProduct, openQuoteModal }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 bg-canvas min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 space-y-6">
          <div className="inline-block px-4 py-1.5 bg-primary/5 text-primary rounded-full text-xs font-bold uppercase tracking-[0.2em]">
            🌱 Signature Export Commodities
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-medium text-primary">
            Focused. <span className="italic text-secondary">Verified</span>. Export.
          </h1>
          <p className="max-w-xl text-zinc-500 text-lg font-medium leading-relaxed">
            Direct export of hibiscus, sesame seed, palm kernel derivatives, coconut products and premium mango through verified African supply networks.
          </p>
        </header>

        <div className="space-y-10">
          {allProducts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => openProduct(p)}
              className={`w-full flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center group bg-white rounded-[3rem] p-8 lg:p-12 shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-1 text-left`}
            >
              {/* Image */}
              <div className="w-full lg:w-5/12 relative flex-shrink-0">
                <div className="absolute -inset-6 bg-accent/10 organic-blob -z-10 group-hover:rotate-6 transition-transform duration-1000"></div>
                <div className="rounded-[2.5rem] overflow-hidden shadow-xl aspect-[4/3]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Info */}
              <div className="w-full lg:w-7/12 space-y-6">
                <div className="text-secondary text-xs font-bold uppercase tracking-[0.4em]">{p.tag}</div>
                <h2 className="text-4xl md:text-6xl font-display font-medium text-primary leading-tight">{p.name}</h2>
                <p className="text-zinc-500 italic text-lg font-light">{p.detail}</p>
                <p className="text-zinc-600 font-medium leading-relaxed hidden md:block">{p.desc}</p>

                {/* Spec pills */}
                <div className="flex flex-wrap gap-2">
                  {p.specs.split('|').slice(0, 3).map((spec, i) => (
                    <span key={i} className="bg-primary/5 text-primary text-xs font-bold px-4 py-2 rounded-full">
                      {spec.trim()}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 text-primary font-bold text-sm pt-2 group-hover:gap-4 transition-all">
                  View Full Details
                  <span className="material-icons-round">east</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <p className="text-zinc-400 font-medium mb-6">Ready to place an order or need more information?</p>
          <button
            onClick={() => openQuoteModal({ mode: 'trade-desk' })}
            className="btn-primary h-16 px-16 bg-primary text-white border-none hover:bg-primary/90 shadow-xl text-lg"
          >
            Contact Our Trade Desk
            <span className="material-icons-round">description</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductsView;

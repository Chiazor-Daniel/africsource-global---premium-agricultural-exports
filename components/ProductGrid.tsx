
import React from 'react';
import { allProducts, ProductDetail } from '../views/ProductDetailView';

interface ProductGridProps {
  openProduct: (product: ProductDetail) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ openProduct }) => {
  return (
    <section id="products" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-center md:text-left">
          <div className="space-y-4">
            <h2 className="text-secondary text-sm font-bold uppercase tracking-[0.3em]">🌱 Signature Export Commodities</h2>
            <h3 className="text-5xl font-display font-medium text-primary">Focused Sourcing. <br />Verified Quality.</h3>
          </div>
          <p className="text-zinc-500 max-w-sm font-medium">
            Export disciplined. Meticulously processed and graded for international manufacturing industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {allProducts.map((p, i) => (
            <button
              key={i}
              onClick={() => openProduct(p)}
              className="group relative bg-canvas rounded-[2.5rem] p-4 overflow-hidden shadow-soft hover:shadow-hover transition-all duration-500 hover:-translate-y-2 text-left w-full"
            >
              <div className="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase text-primary">
                  {p.tag}
                </div>
                {/* View overlay on hover */}
                <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-[2rem]">
                  <div className="flex items-center gap-2 text-white font-bold text-sm">
                    <span className="material-icons-round">open_in_full</span>
                    View Details
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4 space-y-1">
                <div className="text-secondary text-[10px] font-bold uppercase tracking-widest">{p.grade}</div>
                <h4 className="text-2xl font-display font-medium text-zinc-900">{p.name}</h4>
                <p className="text-xs text-zinc-500 leading-relaxed pt-1">{p.detail}</p>
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-primary font-bold text-sm flex items-center gap-2 group/lbl">
                    View Product
                    <span className="material-icons-round text-lg group-hover:translate-x-1 transition-transform">east</span>
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;

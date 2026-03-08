
import React from 'react';
import { assets } from '../constants/assets';

const products = [
  {
    name: 'Hibiscus',
    subtitle: 'Sun-Dried. Export Sorted.',
    image: assets.products.hibiscus,
    align: 'left'
  },
  {
    name: 'Sesame Seed',
    subtitle: 'Machine Cleaned. High Oil Content.',
    image: assets.products.sesame,
    align: 'right'
  },
  {
    name: 'Palm Kernel Oil',
    subtitle: 'Crude & Refined. Stable Supply.',
    image: assets.products.palmKernelOil,
    align: 'left'
  },
  {
    name: 'Pure Coconut Oil',
    subtitle: 'Cold Pressed & Refined Grades.',
    image: assets.products.coconutOil,
    align: 'right'
  },
  {
    name: 'Mango',
    subtitle: 'Grade Sorted. Air & Sea Freight.',
    image: assets.products.mango,
    align: 'left'
  },
];

const ProductSection: React.FC = () => {
  return (
    <section id="products" className="bg-white">
      {products.map((product, idx) => (
        <div key={idx} className={`relative min-h-[70vh] flex items-center overflow-hidden border-b border-zinc-100 group`}>
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
            />
            <div className={`absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700`}></div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <div className={`max-w-xl ${product.align === 'right' ? 'ml-auto text-right' : ''} space-y-4`}>
              <div className="inline-block bg-secondary px-4 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest text-white mb-2">
                Export Ready
              </div>
              <h3 className="text-5xl md:text-8xl font-display font-medium text-white leading-none">
                {product.name}
              </h3>
              <p className="text-xl text-white/80 font-light italic">
                {product.subtitle}
              </p>
              <div className="pt-6">
                <button className="px-8 py-3 border-2 border-white text-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all">
                  Request Specifications
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProductSection;

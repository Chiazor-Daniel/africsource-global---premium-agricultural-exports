
import React from 'react';
import { ViewType, OpenQuoteOptions } from '../App';
import { assets } from '../constants/assets';

export interface ProductDetail {
    name: string;
    tag: string;
    grade: string;
    image: string;
    detail: string;
    desc: string;
    specs: string;
    highlights: string[];
}

export const allProducts: ProductDetail[] = [
    {
        name: 'Hibiscus',
        tag: 'Beverage & Food',
        grade: 'Deep Red Calyx',
        image: assets.products.hibiscus,
        detail: 'Sun-dried. Export sorted. Low foreign matter.',
        desc: 'Deep red calyx, sun-dried and export sorted with consistently low foreign matter content. Prized by beverage, nutraceutical and food colouring industries worldwide. AfricSource supplies from verified West African cultivation zones with traceability documentation per shipment.',
        specs: 'Foreign Matter < 2% | Moisture < 12% | Calyx Grade A | Min. Order: 1MT',
        highlights: ['Sun-dried to colour lock', 'Traceable origin', 'Export sorted & cleaned', 'Bulk & bagged formats'],
    },
    {
        name: 'Sesame Seed',
        tag: 'Food Processing',
        grade: 'High Oil Content',
        image: assets.products.sesame,
        detail: 'Machine cleaned. High oil content. Food processing & oil extraction grade.',
        desc: 'Machine cleaned white and mixed sesame with high oil content for food processing and oil extraction. Consistent purity levels certified per lot. Suitable for tahini, oil mills, confectionary and bakery supply chains globally.',
        specs: 'Oil Content > 50% | Impurities < 0.5% | Moisture < 8% | Min. Order: 5MT',
        highlights: ['Double machine cleaned', 'High oil yield', 'Food & oil extraction grade', 'ISO-22000 compliant supply'],
    },
    {
        name: 'Palm Kernel Cake (PKC)',
        tag: 'Feed Industry',
        grade: 'Consistent Protein',
        image: assets.products.palmKernelCake,
        detail: 'Consistent protein range. Low shell contamination. Feed industry ready.',
        desc: 'A high-value by-product of palm kernel oil extraction, PKC offers consistent crude protein with low shell contamination. Ideal for poultry, ruminant, and aquafeed formulation. AfricSource maintains dedicated PKC supply allocation from certified Nigerian mills.',
        specs: 'Crude Protein 16–18% | Shell < 5% | Moisture < 10% | Min. Order: 20MT',
        highlights: ['Certified mill sourcing', 'Low shell contamination', 'Poultry & aquafeed ready', 'Stable allocation supply'],
    },
    {
        name: 'Palm Kernel Oil (PKO)',
        tag: 'Industrial & Food',
        grade: 'Crude & Refined',
        image: assets.products.palmKernelOil,
        detail: 'Crude & refined options. Industrial and food processing grades. Stable supply allocation.',
        desc: 'Available in crude and refined options for industrial and food processing buyers. Our PKO is sourced from primary extraction mills with stable seasonal allocation. Both grades meet international FFA and moisture benchmarks for soap, oleochemical, and food manufacturing.',
        specs: 'FFA < 5% (Crude) | FFA < 0.5% (Refined) | Moisture < 0.3% | Min. Order: 10MT',
        highlights: ['Crude & refined available', 'Soap & oleochemical grade', 'Stable seasonal allocation', 'Tanker & drum packaging'],
    },
    {
        name: 'Coconut',
        tag: 'Fresh Produce',
        grade: 'Fresh Whole Nuts',
        image: assets.products.coconut,
        detail: 'Fresh whole nuts. Dehusked & export formats available. Bulk container loading ready.',
        desc: 'Fresh whole coconuts and dehusked formats, export graded for international buyers. Available in full husk, semi-husk, and dehusked presentations. Bulk container loading programmes active. Sourced from West African coastal cooperatives.',
        specs: 'Formats: Whole / Dehusked | Size: Grade A & B | Min. Order: 1 x 40ft FCL',
        highlights: ['Multiple format options', 'Container loading ready', 'Cooperative sourced', 'Air & sea freight capable'],
    },
    {
        name: 'Pure Coconut Oil',
        tag: 'Cosmetic & Food',
        grade: 'Cold Pressed & Refined',
        image: assets.products.coconutOil,
        detail: 'Cold pressed & refined grades. Food, cosmetic & private label ready. Moisture controlled packaging.',
        desc: 'Premium cold pressed and RBD refined coconut oil for food, cosmetic and private label brands. Moisture controlled packaging ensures international shelf life. Available in bulk tankers, drums, and branded fill options for white-label clients.',
        specs: 'FFA < 0.5% | Moisture < 0.1% | Peroxide < 5 meq/kg | Min. Order: 5MT',
        highlights: ['Cold pressed & RBD grades', 'Private label ready', 'Cosmetic & food grade', 'Moisture-locked packaging'],
    },
    {
        name: 'Mango',
        tag: 'Fresh Export',
        grade: 'Grade Sorted',
        image: assets.products.mango,
        detail: 'Fresh export varieties. Grade sorted. Air & sea freight supply options.',
        desc: 'Fresh export-grade mango varieties, grade sorted and pack-house processed for European and Asian markets. Air freight programmes for premium varieties April–July. Sea freight bulk programmes for value processing supply. Flexible volumes from 500kg to full container.',
        specs: 'Brix > 14% | Grade A & B | Varieties: Kent, Keitt, Alphonso | Min. Order: 500kg',
        highlights: ['Air & sea freight options', 'Pack-house processed', 'April–July peak window', 'Multiple variety sourcing'],
    },
];

interface ProductDetailViewProps {
    product: ProductDetail;
    setView: (view: ViewType) => void;
    onBack: () => void;
    openQuoteModal: (opts?: OpenQuoteOptions) => void;
}

const ProductDetailView: React.FC<ProductDetailViewProps> = ({ product, setView, onBack, openQuoteModal }) => {
    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 bg-canvas min-h-screen">
            {/* Back + Breadcrumb */}
            <div className="max-w-7xl mx-auto px-6 pt-10 pb-4">
                <button
                    onClick={onBack}
                    className="inline-flex items-center gap-2 text-sm font-bold text-zinc-400 hover:text-primary transition-colors group"
                >
                    <span className="material-icons-round text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    Back to Products
                </button>
            </div>

            {/* Hero Split */}
            <div className="max-w-7xl mx-auto px-6 pb-24">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Image */}
                    <div className="relative group">
                        <div className="absolute -inset-6 bg-secondary/10 organic-blob -z-10 group-hover:rotate-6 transition-transform duration-1000"></div>
                        <div className="rounded-[4rem] overflow-hidden shadow-2xl animate-float aspect-[4/3]">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        {/* Grade badge */}
                        <div className="absolute -bottom-6 -right-4 bg-white rounded-3xl shadow-2xl px-6 py-4 border border-zinc-100">
                            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Grade</div>
                            <div className="text-lg font-display font-bold text-primary">{product.grade}</div>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-8">
                        <div>
                            <div className="text-secondary text-xs font-bold uppercase tracking-[0.4em] mb-3">{product.tag}</div>
                            <h1 className="text-6xl md:text-8xl font-display font-medium text-primary leading-none mb-4">
                                {product.name}
                            </h1>
                            <p className="text-zinc-400 italic font-light text-lg">{product.detail}</p>
                        </div>

                        <p className="text-zinc-600 text-lg leading-relaxed font-medium">{product.desc}</p>

                        {/* Highlights */}
                        <div className="grid grid-cols-2 gap-4">
                            {product.highlights.map((h, i) => (
                                <div key={i} className="flex items-center gap-3 bg-white rounded-2xl px-5 py-4 border border-zinc-100 shadow-soft">
                                    <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                        <span className="material-icons-round text-secondary text-sm">check_circle</span>
                                    </div>
                                    <span className="text-sm font-bold text-primary">{h}</span>
                                </div>
                            ))}
                        </div>

                        {/* Specs block */}
                        <div className="bg-primary rounded-3xl p-8 space-y-2">
                            <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-3">Key Specifications</div>
                            <div className="flex flex-wrap gap-3">
                                {product.specs.split('|').map((spec, i) => (
                                    <span key={i} className="bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-full border border-white/10">
                                        {spec.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-wrap gap-4 pt-2">
                            <button
                                onClick={() => openQuoteModal({ productName: product.name, mode: 'quote' })}
                                className="btn-primary h-16 px-12 bg-primary text-white border-none hover:bg-primary/90 shadow-xl flex-1 md:flex-none"
                            >
                                Request Quote
                                <span className="material-icons-round">description</span>
                            </button>
                            <button
                                onClick={() => openQuoteModal({ productName: product.name, mode: 'trade-desk' })}
                                className="btn-secondary h-16 px-10 flex-1 md:flex-none"
                            >
                                Contact Trade Desk
                                <span className="material-icons-round">east</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailView;

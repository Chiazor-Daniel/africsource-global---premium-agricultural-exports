
import React, { useState, useEffect } from 'react';

export interface QuoteModalConfig {
    open: boolean;
    productName?: string;
    mode?: 'quote' | 'trade-desk';
}

interface QuoteModalProps {
    config: QuoteModalConfig;
    onClose: () => void;
}

const commodities = [
    'Hibiscus (Dried Calyx)',
    'Sesame Seed',
    'Palm Kernel Cake (PKC)',
    'Palm Kernel Oil (PKO)',
    'Coconut (Fresh / Dehusked)',
    'Pure Coconut Oil',
    'Mango (Fresh Export)',
    'Multiple Commodities',
];

const volumes = [
    '< 1 Metric Ton (Sample)',
    '1 – 5 Metric Tons',
    '5 – 20 Metric Tons',
    '20 – 100 Metric Tons',
    '100 MT+ (Contract Supply)',
];

const QuoteModal: React.FC<QuoteModalProps> = ({ config, onClose }) => {
    const [step, setStep] = useState(1);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: '',
        company: '',
        email: '',
        commodity: '',
        volume: '',
        message: '',
    });

    // Sync commodity from product name when modal opens
    useEffect(() => {
        if (config.open) {
            setStep(1);
            setSubmitted(false);
            const matched = commodities.find(c =>
                config.productName && c.toLowerCase().startsWith(config.productName.toLowerCase().split(' ')[0])
            );
            setForm(f => ({ ...f, commodity: matched ?? '' }));
        }
    }, [config.open, config.productName]);

    // Lock body scroll when open
    useEffect(() => {
        document.body.style.overflow = config.open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [config.open]);

    const isQuote = config.mode !== 'trade-desk';
    const title = isQuote ? 'Request a Quote' : 'Talk to Our Trade Desk';
    const sub = isQuote
        ? 'Tell us what you need — we\'ll respond within one business day with pricing and availability.'
        : 'Our trade desk handles logistics, contract supply and long-term partnerships. Drop us a note.';

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (!config.open) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Drawer panel */}
            <div className="fixed top-0 right-0 z-[80] h-full w-full max-w-xl bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-400 ease-out">

                {/* Header */}
                <div className="bg-primary px-8 pt-10 pb-8 flex-shrink-0 relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl" />
                    <div className="relative z-10">
                        <div className="flex items-start justify-between mb-6">
                            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">
                                <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                                AfricSource Trade Desk
                            </div>
                            <button
                                onClick={onClose}
                                className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                            >
                                <span className="material-icons-round text-white text-xl">close</span>
                            </button>
                        </div>
                        <h2 className="text-3xl font-display font-medium text-white leading-tight mb-2">{title}</h2>
                        <p className="text-white/60 text-sm leading-relaxed font-light">{sub}</p>

                        {/* Step indicator — only when not submitted */}
                        {!submitted && (
                            <div className="flex items-center gap-3 mt-6">
                                {[1, 2].map(s => (
                                    <React.Fragment key={s}>
                                        <div className={`flex items-center gap-2 text-xs font-bold transition-all ${step === s ? 'text-accent' : step > s ? 'text-white/40' : 'text-white/20'}`}>
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border-2 transition-all ${step === s ? 'border-accent bg-accent text-primary' : step > s ? 'border-white/40 bg-white/10 text-white/40' : 'border-white/20 text-white/20'}`}>
                                                {step > s ? <span className="material-icons-round text-xs">check</span> : s}
                                            </div>
                                            {s === 1 ? 'Your Details' : 'Commodity & Volume'}
                                        </div>
                                        {s < 2 && <div className={`flex-1 h-px transition-all ${step > 1 ? 'bg-white/30' : 'bg-white/10'}`} />}
                                    </React.Fragment>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-8 py-8">
                    {submitted ? (
                        /* Success state */
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                            <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-2">
                                <span className="material-icons-round text-secondary text-4xl">check_circle</span>
                            </div>
                            <h3 className="text-3xl font-display font-medium text-primary">Request Sent!</h3>
                            <p className="text-zinc-500 leading-relaxed max-w-sm">
                                Thank you, <strong>{form.name.split(' ')[0]}</strong>. Our trade desk will review your request for <strong>{form.commodity || config.productName || 'your commodity'}</strong> and respond within one business day.
                            </p>
                            <div className="bg-canvas rounded-2xl p-5 w-full text-left space-y-3 mt-4">
                                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Enquiry Summary</div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 font-medium">Commodity</span>
                                    <span className="text-primary font-bold">{form.commodity || config.productName}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 font-medium">Volume</span>
                                    <span className="text-primary font-bold">{form.volume || '—'}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400 font-medium">Contact</span>
                                    <span className="text-primary font-bold">{form.email}</span>
                                </div>
                            </div>
                            <button onClick={onClose} className="btn-primary w-full h-14 bg-primary text-white border-none mt-4">
                                Done
                                <span className="material-icons-round">check</span>
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {step === 1 ? (
                                /* Step 1 — Contact info */
                                <>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Full Name *</label>
                                        <input
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="Jane Okonkwo"
                                            className="w-full bg-canvas border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Company / Organisation</label>
                                        <input
                                            name="company"
                                            value={form.company}
                                            onChange={handleChange}
                                            placeholder="Acme Foods Ltd."
                                            className="w-full bg-canvas border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Business Email *</label>
                                        <input
                                            name="email"
                                            type="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="jane@company.com"
                                            className="w-full bg-canvas border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all"
                                        />
                                    </div>

                                    <div className="bg-primary/5 rounded-2xl p-5 flex items-center gap-4 mt-2">
                                        <span className="material-icons-round text-primary text-2xl flex-shrink-0">lock</span>
                                        <p className="text-xs text-zinc-500 leading-relaxed">Your details are used solely to process your enquiry. We never share your information with third parties.</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (!form.name || !form.email) return;
                                            setStep(2);
                                        }}
                                        className="btn-primary w-full h-14 bg-primary text-white border-none mt-2"
                                    >
                                        Continue
                                        <span className="material-icons-round">east</span>
                                    </button>
                                </>
                            ) : (
                                /* Step 2 — Commodity & volume */
                                <>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Commodity *</label>
                                        <select
                                            name="commodity"
                                            value={form.commodity}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-canvas border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all appearance-none"
                                        >
                                            <option value="">Select a commodity…</option>
                                            {commodities.map(c => (
                                                <option key={c} value={c}>{c}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Estimated Volume *</label>
                                        <div className="grid grid-cols-1 gap-2">
                                            {volumes.map(v => (
                                                <label
                                                    key={v}
                                                    className={`flex items-center gap-4 px-5 py-3 rounded-2xl border cursor-pointer transition-all ${form.volume === v ? 'border-secondary bg-secondary/5' : 'border-zinc-200 bg-canvas hover:border-zinc-300'}`}
                                                >
                                                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all ${form.volume === v ? 'border-secondary bg-secondary' : 'border-zinc-300'}`}>
                                                        {form.volume === v && <div className="w-full h-full rounded-full bg-white scale-50 block" />}
                                                    </div>
                                                    <span className="text-sm font-medium text-zinc-700">{v}</span>
                                                    <input type="radio" name="volume" value={v} checked={form.volume === v} onChange={handleChange} className="sr-only" />
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Additional Notes</label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            rows={3}
                                            placeholder="Packaging preferences, delivery port, certifications needed…"
                                            className="w-full bg-canvas border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 focus:border-secondary transition-all resize-none"
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setStep(1)}
                                            className="h-14 px-6 rounded-full border-2 border-zinc-200 text-zinc-500 font-bold text-sm hover:border-zinc-300 transition-all"
                                        >
                                            <span className="material-icons-round text-lg">west</span>
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn-primary flex-1 h-14 bg-primary text-white border-none"
                                        >
                                            Send Request
                                            <span className="material-icons-round">send</span>
                                        </button>
                                    </div>
                                </>
                            )}
                        </form>
                    )}
                </div>

                {/* Footer note */}
                {!submitted && (
                    <div className="px-8 py-4 border-t border-zinc-100 flex items-center gap-3 flex-shrink-0 bg-white">
                        <span className="material-icons-round text-secondary text-lg">schedule</span>
                        <p className="text-xs text-zinc-400 font-medium">Response within <strong className="text-zinc-600">1 business day</strong> · trade@africsource.com</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default QuoteModal;

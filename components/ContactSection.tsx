
import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary rounded-[3rem] p-10 lg:p-20 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <div className="grid lg:grid-cols-2 gap-20 relative z-10">
            <div className="text-white space-y-10">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-display leading-tight">
                  Ready to Source <br />
                  <span className="text-secondary italic font-medium">Premium</span> Quality?
                </h2>
                <p className="text-white/70 text-lg leading-relaxed max-w-md">
                  Contact our trade desk today to discuss bulk shipping, packaging specifications, or long-term supply partnerships.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <span className="material-icons-round text-secondary">email</span>
                  </div>
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-widest font-bold">Email Us</div>
                    <div className="text-xl font-medium">trade@africsource.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                    <span className="material-icons-round text-secondary">call</span>
                  </div>
                  <div>
                    <div className="text-xs text-white/50 uppercase tracking-widest font-bold">Call Us</div>
                    <div className="text-xl font-medium">+44 734 736 2643</div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-primary overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="flex items-center pl-8 text-sm font-medium text-white/80">
                    Trusted by 200+ global importers
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl">
              <form className="space-y-6" onSubmit={e => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Full Name</label>
                    <input type="text" className="w-full bg-canvas border-zinc-100 rounded-xl px-4 py-3 focus:ring-secondary focus:border-secondary transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Email</label>
                    <input type="email" className="w-full bg-canvas border-zinc-100 rounded-xl px-4 py-3 focus:ring-secondary focus:border-secondary transition-all" placeholder="john@company.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Commodity Interests</label>
                  <select className="w-full bg-canvas border-zinc-100 rounded-xl px-4 py-3 focus:ring-secondary focus:border-secondary transition-all appearance-none">
                    <option>Hibiscus (Dried Calyx)</option>
                    <option>Sesame Seed</option>
                    <option>Palm Kernel Cake (PKC)</option>
                    <option>Palm Kernel Oil (PKO)</option>
                    <option>Coconut (Fresh / Dehusked)</option>
                    <option>Pure Coconut Oil</option>
                    <option>Mango (Fresh Export)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Your Message</label>
                  <textarea rows={4} className="w-full bg-canvas border-zinc-100 rounded-xl px-4 py-3 focus:ring-secondary focus:border-secondary transition-all" placeholder="How can we help your supply chain?"></textarea>
                </div>

                <button type="submit" className="btn-primary w-full h-14 bg-primary text-white text-lg">
                  Send Inquiry
                  <span className="material-icons-round">send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;


import React from 'react';
import { ViewType, OpenQuoteOptions } from '../App';

interface FooterProps {
  setView: (view: ViewType) => void;
  openQuoteModal: (opts?: OpenQuoteOptions) => void;
}

const Footer: React.FC<FooterProps> = ({ setView, openQuoteModal }) => {
  return (
    <footer className="bg-primary-dark text-white py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-24 bg-canvas -translate-y-12 rounded-[100%] scale-x-110"></div>

      <div className="max-w-7xl mx-auto relative z-10 pt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <button onClick={() => setView('home')} className="flex items-center gap-3 text-left">
              <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center shadow-lg">
                <span className="material-icons-round text-primary-dark text-2xl">eco</span>
              </div>
              <span className="text-3xl font-display font-bold tracking-tighter">AfricSource</span>
            </button>
            <p className="text-white/60 font-medium leading-relaxed max-w-xs">
              Bridging the gap between Africa's premium smallholders and the global marketplace. Reliable. Sustainable. Grade A.
            </p>
            <div className="flex gap-4">
              {['facebook', 'alternate_email', 'public', 'camera_alt'].map((icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-accent hover:text-primary-dark transition-all duration-300">
                  <span className="material-icons-round">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-secondary text-xs font-bold uppercase tracking-[0.3em] mb-10">Company</h4>
            <ul className="space-y-4 font-medium text-white/70">
              <li><button onClick={() => setView('products')} className="hover:text-accent transition-colors">Our Commodities</button></li>
              <li><button onClick={() => setView('impact')} className="hover:text-accent transition-colors">Sustainability</button></li>
              <li><button onClick={() => setView('team')} className="hover:text-accent transition-colors">Leadership</button></li>
              <li><button onClick={() => openQuoteModal({ mode: 'trade-desk' })} className="hover:text-accent transition-colors">Trade Desk</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-secondary text-xs font-bold uppercase tracking-[0.3em] mb-10">Resources</h4>
            <ul className="space-y-4 font-medium text-white/70">
              <li><a href="#" className="hover:text-accent transition-colors">ISO 22000 Specs</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Logistics Guide</a></li>
              <li><button onClick={() => openQuoteModal()} className="hover:text-accent transition-colors">Partner Program</button></li>
              <li><a href="#" className="hover:text-accent transition-colors">Market Report</a></li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-secondary text-xs font-bold uppercase tracking-[0.3em] mb-10">Stay Updated</h4>
            <p className="text-white/50 text-sm">Join our trade newsletter for weekly commodity pricing insights.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email" className="bg-white/5 border-none rounded-full px-5 py-3 text-sm focus:ring-1 focus:ring-accent w-full" />
              <button className="bg-accent text-primary-dark p-3 rounded-full hover:scale-110 transition-transform">
                <span className="material-icons-round">east</span>
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-white/30 text-xs font-bold uppercase tracking-widest">
          <p>© 2024 AfricSource Global. All Rights Reserved.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

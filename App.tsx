
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeView from './views/HomeView';
import ProductsView from './views/ProductsView';
import ProductDetailView, { ProductDetail } from './views/ProductDetailView';
import ImpactView from './views/ImpactView';
import TeamView from './views/TeamView';
import ContactView from './views/ContactView';
import Footer from './components/Footer';
import GeminiAdvisor from './components/GeminiAdvisor';
import QuoteModal, { QuoteModalConfig } from './components/QuoteModal';

export type ViewType = 'home' | 'products' | 'product-detail' | 'impact' | 'team' | 'contact';

export interface OpenQuoteOptions {
  productName?: string;
  mode?: 'quote' | 'trade-desk';
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductDetail | null>(null);
  const [quoteModal, setQuoteModal] = useState<QuoteModalConfig>({ open: false });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const openProduct = (product: ProductDetail) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  const setView = (view: ViewType) => {
    setCurrentView(view);
  };

  const openQuoteModal = (opts: OpenQuoteOptions = {}) => {
    setQuoteModal({ open: true, productName: opts.productName, mode: opts.mode ?? 'quote' });
  };

  const closeQuoteModal = () => setQuoteModal({ open: false });

  const renderView = () => {
    switch (currentView) {
      case 'home': return <HomeView setView={setView} openProduct={openProduct} openQuoteModal={openQuoteModal} />;
      case 'products': return <ProductsView setView={setView} openProduct={openProduct} openQuoteModal={openQuoteModal} />;
      case 'product-detail': return selectedProduct
        ? <ProductDetailView product={selectedProduct} setView={setView} onBack={() => setView('products')} openQuoteModal={openQuoteModal} />
        : <ProductsView setView={setView} openProduct={openProduct} openQuoteModal={openQuoteModal} />;
      case 'impact': return <ImpactView openQuoteModal={openQuoteModal} />;
      case 'team': return <TeamView />;
      case 'contact': return <ContactView />;
      default: return <HomeView setView={setView} openProduct={openProduct} openQuoteModal={openQuoteModal} />;
    }
  };

  return (
    <div className="min-h-screen font-sans bg-canvas selection:bg-accent selection:text-primary">
      <Navbar currentView={currentView} setView={setView} />

      <main className={currentView === 'home' ? '' : 'pt-20'}>
        {renderView()}
      </main>

      <Footer setView={setView} openQuoteModal={openQuoteModal} />
      <GeminiAdvisor />
      <QuoteModal config={quoteModal} onClose={closeQuoteModal} />
    </div>
  );
};

export default App;

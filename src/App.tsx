import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoriesSection } from './components/CategoriesSection';
import { ProductCatalog } from './components/ProductCatalog';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { EditorialLookbook } from './components/EditorialLookbook';
import { CartDrawer } from './components/CartDrawer';
import { AboutSection } from './components/AboutSection';
import { ValuesSection } from './components/ValuesSection';
import { BlogSection } from './components/BlogSection';
import TrackingPage from './app/tracking/page';
import { Newsletter } from './components/Newsletter';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';
import { LegalModal, LegalType } from './components/LegalModal';
import { Product, CartItem, QuotePrefill } from './types';
import { productsData } from './data/products';

export default function App() {
  // Cart state initialized with items by default
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: productsData[1], // VÉLORA Silk Pro — Leopard Gold Edition
      quantity: 1
    },
    {
      product: productsData[7], // VÉLORA Leopard Silk Scrunchies Duo
      quantity: 1
    }
  ]);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [legalType, setLegalType] = useState<LegalType>(null);
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/tracking') {
      return 'seguiment';
    }
    return 'inici';
  });
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);

  // Sync active tab with URL hash or /tracking path on initial load & hashchange
  useEffect(() => {
    const validTabs = ['inici', 'colleccions', 'sobre-nosaltres', 'blog', 'seguiment', 'contacte'];
    const syncFromUrl = () => {
      if (window.location.pathname === '/tracking') {
        setActiveSection('seguiment');
        return;
      }
      const hash = window.location.hash.replace('#', '');
      if (hash === 'productes') {
        setActiveSection('colleccions');
        setTimeout(() => {
          document.getElementById('productes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
      if (validTabs.includes(hash)) {
        setActiveSection(hash);
      }
    };
    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    return () => window.removeEventListener('hashchange', syncFromUrl);
  }, []);

  const handleNavigate = (sectionId: string) => {
    const resolvedSection = sectionId === 'productes' ? 'colleccions' : sectionId;
    setActiveSection(resolvedSection);
    const targetUrl = resolvedSection === 'seguiment' ? '/tracking' : `/#${resolvedSection}`;
    window.history.replaceState(null, '', targetUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategoryFilter(categoryId);
    setActiveSection('colleccions');
    window.history.replaceState(null, '', '/#colleccions');
    setTimeout(() => {
      document.getElementById('productes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleExploreProducts = () => {
    setSelectedCategoryFilter('all');
    setActiveSection('colleccions');
    window.history.replaceState(null, '', '/#colleccions');
    setTimeout(() => {
      document.getElementById('productes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleRequestQuote = (product: Product) => {
    setQuotePrefill({
      productRef: product.b2bLogistics?.reference || product.id,
      productName: product.name,
      timestamp: Date.now()
    });
    setActiveSection('contacte');
    window.history.replaceState(null, '', '/#contacte');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#fffcf7] text-[#39251f] selection:bg-[#541b2a] selection:text-[#fffcf7]">
      
      {/* 2. Top Luxury Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activeSection === 'inici' && (
          <div className="animate-in fade-in duration-300">
            {/* 3. Hero Section */}
            <Hero
              onDiscoverCollection={() => handleNavigate('colleccions')}
              onExploreProducts={handleExploreProducts}
            />
            {/* Abans & Després: Transformació Capil·lar */}
            <BeforeAfterSection />
          </div>
        )}

        {activeSection === 'colleccions' && (
          <div className="animate-in fade-in duration-300">
            {/* 4. Col·leccions i Categories */}
            <CategoriesSection
              onSelectCategory={handleCategorySelect}
            />
            {/* 5. Catàleg de Productes ("Els nostres imprescindibles" + Càpsula Lleopard + B2B) */}
            <ProductCatalog
              onAddToCart={(product) => handleAddToCart(product, 1)}
              onQuickView={(product) => setQuickViewProduct(product)}
              onRequestQuote={handleRequestQuote}
              selectedCategoryFilter={selectedCategoryFilter}
              onFilterChange={(cat) => setSelectedCategoryFilter(cat)}
            />
            {/* Editorial Lookbook */}
            <EditorialLookbook
              onSelectProductFilter={handleCategorySelect}
            />
          </div>
        )}

        {activeSection === 'sobre-nosaltres' && (
          <div className="animate-in fade-in duration-300">
            {/* 7. Secció Sobre Nosaltres */}
            <AboutSection />
            {/* 8. Secció de Valors */}
            <ValuesSection />
          </div>
        )}

        {activeSection === 'blog' && (
          <div className="animate-in fade-in duration-300">
            {/* Blog Editorial & Logística B2B */}
            <BlogSection />
            {/* 9. Newsletter ("Forma part de l'univers VÉLORA") */}
            <Newsletter />
          </div>
        )}

        {activeSection === 'seguiment' && (
          <div className="animate-in fade-in duration-300">
            {/* Seguiment d'Enviaments connectat a SheetDB */}
            <TrackingPage />
          </div>
        )}

        {activeSection === 'contacte' && (
          <div className="animate-in fade-in duration-300">
            {/* 10. Secció de Contacte & Sol·licitud de Pressupost B2B */}
            <ContactSection quotePrefill={quotePrefill} />
          </div>
        )}
      </main>

      {/* 11. Footer Elegant amb fons xocolata i motiu sutil de lleopard */}
      <Footer
        onOpenLegal={(type) => setLegalType(type)}
        onNavigate={handleNavigate}
      />

      {/* 6. Carretó de Compres Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quick View Product Modal */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onRequestQuote={handleRequestQuote}
      />

      {/* Interactive Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
      />

      {/* Account Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />

      {/* Legal Modals (Avís legal, Privacitat, Cookies) */}
      <LegalModal
        type={legalType}
        onClose={() => setLegalType(null)}
      />

    </div>
  );
}

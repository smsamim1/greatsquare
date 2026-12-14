import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RegulatoryPage from './pages/RegulatoryPage';
import ClassificationPage from './pages/ClassificationPage';
import SystemsPage from './pages/SystemsPage';
import { TRANSLATIONS, LANGUAGES } from './data/translations';

const SEO_METADATA = {
  home: {
    title: 'Great Square | Certified Medical Equipment & Diagnostic Systems',
    description:
      'Explore EU MDR, US FDA, and China NMPA certified ultrasound, digital X-ray, ECG, ICU, surgical, sterilization, and laboratory systems from Great Square.',
  },
  about: {
    title: 'About SQUARE MEDTECH & Great Square | Medical Equipment Division',
    description:
      'Learn how Square Medical Technology (Shenzhen) Co., Ltd and its medical equipment division Great Square serve hospitals and physicians worldwide.',
  },
  regulatory: {
    title: 'Global Regulatory Standards | EU MDR, US FDA & China NMPA — Great Square',
    description:
      'Clear guide to EU MDR (EU 2017/745), US FDA 510(k)/PMA, and China NMPA certifications for doctors and hospital procurement teams.',
  },
  classification: {
    title: 'Medical Device Classification (Class I – III) | Great Square',
    description:
      'Compare Class I, Class IIa/IIb, and Class III medical device classifications across EU MDR, US FDA, and China NMPA with hospital equipment examples.',
  },
  systems: {
    title: 'Exclusive Medical Systems Catalog | Great Square',
    description:
      'Browse 24 certified mid-range medical systems across 12 clinical departments including Ultrasound, Digital X-Ray, Cardiology, ICU, Surgery, Lab, and CSSD.',
  },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedReg, setSelectedReg] = useState('EU_MDR');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [lang, setLang] = useState('en');

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  // Sync URL hash for shareable SEO-friendly navigation & browser back/forward buttons
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['home', 'about', 'regulatory', 'classification', 'systems'].includes(hash)) {
        setCurrentPage(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Update <title>, <meta name="description">, and <html lang> dynamically per page
  useEffect(() => {
    const meta = SEO_METADATA[currentPage] || SEO_METADATA.home;
    document.title = meta.title;
    document.documentElement.lang = lang;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPage, lang]);

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    window.location.hash = `#/${pageId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRegTab = (regCode) => {
    setSelectedReg(regCode);
    setCurrentPage('regulatory');
    window.location.hash = '#/regulatory';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    setCurrentPage('systems');
    window.location.hash = '#/systems';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (productName = 'Complete Product Catalog') => {
    setSelectedProduct(productName);
    setQuoteModalOpen(true);
  };

  return (
    <div
      dir={activeLangObj.dir}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-900"
    >
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onSelectRegTab={handleSelectRegTab}
        onSelectCategory={handleSelectCategory}
        onOpenQuote={handleOpenQuote}
        lang={lang}
        setLang={setLang}
        t={t}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectRegTab={handleSelectRegTab}
            onSelectCategory={handleSelectCategory}
            onOpenQuote={handleOpenQuote}
            t={t}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            t={t}
          />
        )}
        {currentPage === 'regulatory' && (
          <RegulatoryPage
            selectedReg={selectedReg}
            setSelectedReg={setSelectedReg}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            t={t}
          />
        )}
        {currentPage === 'classification' && (
          <ClassificationPage
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            t={t}
          />
        )}
        {currentPage === 'systems' && (
          <SystemsPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onOpenQuote={handleOpenQuote}
            t={t}
          />
        )}
      </main>

      <Footer />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}
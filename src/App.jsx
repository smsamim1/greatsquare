import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RegulatoryPage from './pages/RegulatoryPage';
import ClassificationPage from './pages/ClassificationPage';
import SystemsPage from './pages/SystemsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedReg, setSelectedReg] = useState('CE');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRegTab = (regCode) => {
    setSelectedReg(regCode);
    setCurrentPage('regulatory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSpecialty = (specialtyName) => {
    setSelectedSpecialty(specialtyName);
    setCurrentPage('systems');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (productName = 'Technical Dossier & Institutional Inquiry') => {
    setSelectedProduct(productName);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onSelectRegTab={handleSelectRegTab}
        onSelectSpecialty={handleSelectSpecialty}
        onOpenQuote={handleOpenQuote}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectRegTab={handleSelectRegTab}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'regulatory' && (
          <RegulatoryPage
            selectedReg={selectedReg}
            setSelectedReg={setSelectedReg}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
          />
        )}
        {currentPage === 'classification' && (
          <ClassificationPage onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'systems' && (
          <SystemsPage
            selectedSpecialty={selectedSpecialty}
            setSelectedSpecialty={setSelectedSpecialty}
            onOpenQuote={handleOpenQuote}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        selectedProduct={selectedProduct}
      />
    </div>
  );
}
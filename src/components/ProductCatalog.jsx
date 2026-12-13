import React, { useState } from 'react';
import { Search, ShieldCheck, ArrowRight } from 'lucide-react';
import { PRODUCTS_LIST, MEDICAL_SECTORS } from '../data/equipmentData';

export default function ProductCatalog({ activeCategory, setActiveCategory, onOpenQuote }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PRODUCTS_LIST.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="catalog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-brand-blue uppercase">
              Certified Medical Devices
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-navy-900">
              Equipment & Solutions Catalog
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search MRI, Ventilator, Drill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-blue"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
              activeCategory === 'all'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Equipment ({PRODUCTS_LIST.length})
          </button>
          {MEDICAL_SECTORS.map((sector) => (
            <button
              key={sector.id}
              onClick={() => setActiveCategory(sector.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                activeCategory === sector.id
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {sector.title.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition flex flex-col"
            >
              <div className="h-48 bg-slate-100 relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 bg-navy-900/90 text-white text-[10px] font-semibold px-2.5 py-1 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-blue-400" /> {item.badge}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
                  {item.categoryLabel}
                </span>
                <h3 className="mt-1 text-base font-bold text-navy-900 leading-snug">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-[11px] text-slate-700">
                  {item.specs.map((spec, idx) => (
                    <li key={idx}>• {spec}</li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <button
                    onClick={() => onOpenQuote(item.name)}
                    className="w-full py-2.5 px-4 rounded-lg bg-slate-900 hover:bg-brand-blue text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    Request Quote <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 text-slate-500 text-sm">
            No equipment matched your filter. Please contact our engineering team for custom sourcing.
          </div>
        )}
      </div>
    </section>
  );
}
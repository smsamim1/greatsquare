import React from 'react';
import { Phone, Mail, MapPin, Globe, MessageCircle } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const officialWebsites = [
    'www.squaremedtech.com',
    'www.squaremedtrust.com',
    'www.squareadvisory.com',
    'www.jnlsmt.org',
    'www.squareedutrust.com',
    'www.greatsquaremed.com',
  ];

  return (
    <footer className="bg-navy-900 text-white border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Logo Placeholder & Parent Company Info */}
          <div>
            <div className="flex items-center gap-3">
              <div className="h-11 min-w-[44px] px-2 rounded-lg bg-white/5 border border-dashed border-blue-400/50 flex items-center justify-center overflow-hidden">
                <img
                  src="/logo.png"
                  alt="Great Square Logo"
                  className="h-9 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'block';
                  }}
                />
                <span className="hidden text-[10px] text-blue-300 font-mono px-1">
                  LOGO
                </span>
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-wider block leading-none">
                  GREAT SQUARE
                </span>
                <span className="text-[9px] tracking-[0.18em] text-blue-300 uppercase block mt-1">
                  Research-Validated MedTech
                </span>
              </div>
            </div>

            <div className="mt-5 text-xs font-bold tracking-wide text-white uppercase">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </div>

            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              Advancing medical technology, regulatory science, and certified clinical equipment partnerships between China and Bangladesh.
            </p>

            {/* Social Links */}
            <div className="mt-6 space-y-2.5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium w-fit transition"
              >
                <span className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center font-bold text-[11px]">
                  f
                </span>
                Square MedTech
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium w-fit transition"
              >
                <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center font-bold text-[10px]">
                  ▶
                </span>
                @SQUAREMEDTECH
              </a>
            </div>
          </div>

          {/* Column 2: Our Offices (Using info@greatsquaremed.com) */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">
              Our Offices
            </h4>
            <ul className="space-y-4 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <a href="tel:+8619811976744" className="hover:text-white">
                  +86 19811976744
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <a href="mailto:info@greatsquaremed.com" className="text-blue-300 hover:text-white">
                  info@greatsquaremed.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">China:</strong> 436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China. ZIP Code: 518000.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Dhaka:</strong> Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Postal Code: 1213.
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Websites */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">
              Official Websites
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              {officialWebsites.map((site) => (
                <li key={site} className="flex items-center gap-2.5">
                  <Globe className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <a
                    href={`https://${site}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition"
                  >
                    {site}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">
              Portal Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white">
                  • Executive Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white">
                  • Square MedTech & Great Square
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('regulatory')} className="hover:text-white">
                  • CE MDR, US FDA & NMPA Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('classification')} className="hover:text-white">
                  • Medical Device Risk Classification
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('systems')} className="hover:text-white">
                  • Exclusive Clinical Systems
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-navy-950 border-t border-white/10 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <div>
            Copyright © Great Square | Square MedTech Group. All Rights Reserved.
          </div>
          <a
            href="https://wa.me/8619811976744"
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Direct WhatsApp Support
          </a>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/8619811976744"
        target="_blank"
        rel="noreferrer"
        aria-label="Direct WhatsApp Support"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl flex items-center justify-center transition transform hover:scale-105"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
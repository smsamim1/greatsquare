import React from 'react';
import { Phone, Mail, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

const GROUP_WEBSITES = [
  { label: 'www.greatsquare.com', url: 'https://www.greatsquare.com', current: true },
  { label: 'www.squaremedtech.com', url: 'https://www.squaremedtech.com', current: false },
  { label: 'www.squaremedtrust.com', url: 'https://www.squaremedtrust.com', current: false },
  { label: 'www.squareadvisory.org', url: 'https://www.squareadvisory.org', current: false },
  { label: 'www.jnlsmt.org', url: 'https://www.jnlsmt.org', current: false },
  { label: 'www.squareedutrust.com', url: 'https://www.squareedutrust.com', current: false },
];

export default function Footer({ t }) {
  const safeT = t || {};

  return (
    <footer className="bg-[#0B192C] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Great Square Logo & Parent Holding Company Text */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo
              src="/logos/great-square.png"
              alt="GREAT SQUARE"
              variant="white"
              className="h-7 w-auto"
            />

            <p className="text-xs text-slate-200 leading-relaxed max-w-sm">
              {safeT.footerDesc ||
                'Certified medical equipment division supplying EU MDR, US FDA, and China NMPA approved diagnostic, surgical, ICU, sterilization, and laboratory systems worldwide.'}
            </p>

            <div className="pt-3 border-t border-white/15">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-sky-400">
                {safeT.parentHolding || 'Parent Holding Company'}
              </span>
              <p className="mt-1.5 text-xs font-extrabold uppercase tracking-wide text-white">
                SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
              </p>
            </div>
          </div>

          {/* Column 2: Global Offices & Direct Contact */}
          <div className="lg:col-span-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {safeT.globalOfficesTitle || 'Global Offices & Direct Inquiry'}
            </h3>

            <ul className="mt-4 space-y-3 text-xs text-slate-200 leading-relaxed">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href="tel:+8619811976744"
                  className="font-bold hover:text-sky-300 transition"
                >
                  (+86) 198 1197 6744
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href="mailto:product@squaremedtech.com"
                  className="font-bold hover:text-sky-300 transition"
                >
                  product@squaremedtech.com
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">
                    {safeT.chinaHqShort || 'China Headquarters:'}
                  </strong>{' '}
                  {safeT.chinaHqAddr ||
                    "436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China (ZIP: 518000)."}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">
                    {safeT.dhakaOfficeShort || 'Dhaka Office:'}
                  </strong>{' '}
                  {safeT.dhakaOfficeAddr ||
                    'Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka 1213, Bangladesh.'}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Group Websites */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              {safeT.officialWebsitesTitle || 'Official Websites'}
            </h3>

            <ul className="mt-4 space-y-2.5 text-xs font-bold text-slate-200">
              {GROUP_WEBSITES.map((site) => (
                <li key={site.url} className="flex items-center justify-between gap-2">
                  <a
                    href={site.url}
                    target={site.current ? '_self' : '_blank'}
                    rel={site.current ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-2 hover:text-sky-300 transition truncate"
                  >
                    <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="truncate">{site.label}</span>
                  </a>

                  {site.current ? (
                    <span className="text-[10px] font-extrabold bg-blue-600 text-white px-2 py-0.5 rounded shrink-0">
                      {safeT.thisWebsiteBadge || 'This Website'}
                    </span>
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#071120] border-t border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <span>
            &copy; {new Date().getFullYear()}{' '}
            {safeT.copyrightText ||
              'Great Square — Square Medical Technology (Shenzhen) Co., Ltd. All Rights Reserved.'}
          </span>
          <a
            href="https://wa.me/8619811976744"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-sky-400 hover:underline"
          >
            {safeT.whatsappSupport ||
              'Direct WhatsApp Support ((+86) 198 1197 6744)'}
          </a>
        </div>
      </div>
    </footer>
  );
}
'use client';

import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer>
      {/* ════════════════════════════════════════ */}
      {/* BLOCK A: HOME PARTNERS BANNER          */}
      {/* ════════════════════════════════════════ */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h3 className="text-lg font-bold text-gray-900 mb-5">
            Our Home Partners
          </h3>
          <div className="flex flex-wrap items-center gap-4">
            {/* HBFC — prominent partner */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm px-6 py-4 flex items-center gap-3 min-w-[180px]">
              <div className="w-10 h-10 rounded-lg bg-emerald-700 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xs font-bold leading-none">HBFC</span>
              </div>
              <div>
                <span className="text-sm font-bold text-gray-800">HBFC</span>
                <p className="text-[10px] text-gray-400 leading-tight">House Building<br />Finance Company</p>
              </div>
            </div>

            {/* Placeholder partner logos */}
            {['HBL', 'UBL', 'MCB', 'Bank Alfalah'].map((bank) => (
              <div
                key={bank}
                className="bg-white rounded-xl border border-gray-200 shadow-sm px-5 py-4 flex items-center justify-center min-w-[100px]"
              >
                <span className="text-sm font-bold text-gray-700">{bank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════ */}
      {/* BLOCK B: MAIN INFORMATION GRID         */}
      {/* ════════════════════════════════════════ */}
      <div className="bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* ── Column 1: Company ── */}
            <div>
              <h3 className="text-base font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2.5">
                {[
                  'About Us',
                  'Contact Us',
                  'Jobs',
                  'Help & Support',
                  'Advertise On RealEstatePortal',
                  'Terms Of Use',
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Column 2: Connect ── */}
            <div>
              <h3 className="text-base font-bold text-white mb-4">Connect</h3>
              <ul className="space-y-2.5">
                {[
                  'Blog',
                  'News',
                  'Forum',
                  'Expo',
                  'Real Estate Agents',
                  'Add Property',
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-400 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Column 3: Head Office ── */}
            <div>
              <h3 className="text-base font-bold text-white mb-4">Head Office</h3>
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Pearl One, 94-B/I, MM Alam Road,<br />
                    Gulberg III, Lahore, Pakistan
                  </p>
                </div>
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-zinc-400 text-sm">0800-RealEstatePortal (92633)</p>
                    <p className="text-zinc-500 text-[11px]">Monday To Sunday 9AM To 6PM</p>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                  <a
                    href="mailto:info@realestateportal.com"
                    className="text-zinc-400 hover:text-white transition-colors text-sm underline underline-offset-2"
                  >
                    Email Us
                  </a>
                </div>
              </div>
            </div>

            {/* ── Column 4: Roshan Digital + Social ── */}
            <div>
              {/* Roshan Digital Account */}
              <div className="flex items-center gap-3 bg-zinc-800 rounded-xl px-4 py-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-emerald-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-white text-[10px] font-bold leading-tight text-center">
                    RDA
                  </span>
                </div>
                <div>
                  <p className="text-white text-xs font-bold uppercase tracking-wide leading-tight">
                    Roshan Digital<br />Account
                  </p>
                </div>
              </div>

              {/* Get Connected */}
              <h3 className="text-base font-bold text-white mb-4">Get Connected</h3>
              <div className="flex flex-wrap gap-2.5">
                {/* Facebook */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center hover:brightness-110 transition-all"
                  aria-label="Facebook"
                >
                  <span className="text-white text-sm font-bold">f</span>
                </a>
                {/* Instagram */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center hover:brightness-110 transition-all"
                  aria-label="Instagram"
                >
                  <span className="text-white text-sm font-bold">◻</span>
                </a>
                {/* YouTube */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center hover:brightness-110 transition-all"
                  aria-label="YouTube"
                >
                  <span className="text-white text-sm font-bold">▶</span>
                </a>
                {/* X (Twitter) */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-black border border-zinc-700 flex items-center justify-center hover:brightness-150 transition-all"
                  aria-label="X (formerly Twitter)"
                >
                  <span className="text-white text-xs font-bold">X</span>
                </a>
                {/* LinkedIn */}
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-sky-700 flex items-center justify-center hover:brightness-110 transition-all"
                  aria-label="LinkedIn"
                >
                  <span className="text-white text-sm font-bold">in</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════ */}
      {/* BOTTOM UTILITY BAR                     */}
      {/* ════════════════════════════════════════ */}
      <div className="bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-zinc-500 text-xs text-center sm:text-left">
            © Copyright 2007 - 2026 RealEstatePortal. All Rights Reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 bg-white text-zinc-800 text-xs font-bold uppercase px-4 py-2 rounded-full hover:bg-zinc-100 transition-colors shadow-sm"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            TOP
          </button>
        </div>
      </div>
    </footer>
  );
}

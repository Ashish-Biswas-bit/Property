'use client';

import { useState } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState<'BUY' | 'RENT' | 'PROJECTS'>('BUY');

  const tabs = ['BUY', 'RENT', 'PROJECTS'] as const;

  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Multi-Layer Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          filter: 'brightness(0.75)',
        }}
      />
      {/* Warm gradient overlay — complements the luxury interior lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/50 to-black/80" />
      {/* Subtle decorative texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Decorative Top Accent */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent rounded-full" />
        </div>

        {/* Tagline */}
        <p className="text-emerald-300 text-sm sm:text-base font-medium tracking-[0.2em] uppercase text-center mb-3">
          Pakistan's #1 Real Estate Platform
        </p>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center mb-3 leading-tight drop-shadow-lg">
          Find Your Perfect{' '}
          <span className="bg-gradient-to-r from-emerald-300 to-emerald-400 bg-clip-text text-transparent">
            Property
          </span>
        </h1>
        <p className="text-white/70 text-base sm:text-lg text-center mb-8 max-w-2xl mx-auto">
          Browse thousands of properties for sale, rent & investment across Pakistan
        </p>

        {/* Toggle Tabs */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex bg-black/30 backdrop-blur-md rounded-xl p-1.5 gap-x-3 border border-white/10 shadow-lg shadow-black/20">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 text-sm font-semibold rounded-lg border-2 transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-white text-gray-900 border-white shadow-lg shadow-white/10'
                    : 'text-white/90 border-white/20 hover:bg-white/10 hover:border-white/50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search Console */}
        <div className="relative rounded-xl p-4 sm:p-6 max-w-4xl mx-auto backdrop-blur-xl bg-white/[0.08] border border-white/10 shadow-2xl shadow-black/30">
          {/* Inner glow accent */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row gap-4">
            {/* City Dropdown */}
            <div className="relative flex-1">
              <label className="block text-white/80 text-xs font-semibold mb-1.5 tracking-wide">
                City
              </label>
              <div className="relative">
                <select className="w-full bg-white/[0.07] border border-white/20 text-white rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:border-emerald-400/60 transition-all duration-200">
                  <option value="islamabad" className="text-gray-900">Islamabad</option>
                  <option value="karachi" className="text-gray-900">Karachi</option>
                  <option value="lahore" className="text-gray-900">Lahore</option>
                  <option value="rawalpindi" className="text-gray-900">Rawalpindi</option>
                  <option value="faisalabad" className="text-gray-900">Faisalabad</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
              </div>
            </div>

            {/* Location Input */}
            <div className="relative flex-[2]">
              <label className="block text-white/80 text-xs font-semibold mb-1.5 tracking-wide">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                <input
                  type="text"
                  placeholder="Enter area, society, or landmark"
                  className="w-full bg-white/[0.07] border border-white/20 text-white rounded-lg pl-10 pr-4 py-3 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:border-emerald-400/60 transition-all duration-200"
                />
              </div>
            </div>

            {/* Find Button */}
            <div className="flex items-end">
              <button className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold px-8 py-3 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-emerald-900/40 hover:shadow-emerald-800/50 hover:-translate-y-0.5">
                <Search className="w-5 h-5" />
                <span>FIND</span>
              </button>
            </div>
          </div>

          {/* Sub-filters Row */}
          <div className="relative flex flex-wrap justify-center gap-4 mt-4 pt-4 border-t border-white/10">
            <button className="text-white/70 text-sm hover:text-emerald-300 transition-colors duration-200">
              More Options
            </button>
            <span className="text-white/15">|</span>
            <button className="text-white/70 text-sm hover:text-emerald-300 transition-colors duration-200">
              Change Currency
            </button>
            <span className="text-white/15">|</span>
            <button className="text-white/70 text-sm hover:text-emerald-300 transition-colors duration-200">
              Change Area Unit
            </button>
            <span className="text-white/15">|</span>
            <button className="text-white/70 text-sm hover:text-emerald-300 transition-colors duration-200">
              Reset Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

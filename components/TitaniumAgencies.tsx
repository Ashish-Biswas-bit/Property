'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const agencies = [
  {
    id: 1,
    name: 'Monarch International',
    location: 'Islamabad',
    logoBg: 'bg-emerald-800',
    logoText: 'MI',
    logoColor: 'text-white',
  },
  {
    id: 2,
    name: 'Rich Key Properties',
    location: 'Karachi',
    logoBg: 'bg-gray-900',
    logoText: 'RKP',
    logoColor: 'text-amber-400',
  },
  {
    id: 3,
    name: 'Majid Real Estate & Builders',
    location: 'Lahore',
    logoBg: 'bg-white',
    logoText: 'M',
    logoColor: 'text-red-600',
    logoBorder: true,
  },
  {
    id: 4,
    name: 'Land Marketing',
    location: 'Rawalpindi',
    logoBg: 'bg-white',
    logoText: 'LM',
    logoColor: 'text-blue-600',
    logoBorder: true,
  },
  {
    id: 5,
    name: 'Property Time Pvt LTD',
    location: 'Islamabad',
    logoBg: 'bg-white',
    logoText: 'PT',
    logoColor: 'text-amber-700',
    logoBorder: true,
  },
  {
    id: 6,
    name: 'Mount Constructions & Real Estate Pvt. Ltd',
    location: 'Peshawar',
    logoBg: 'bg-gray-900',
    logoText: 'MC',
    logoColor: 'text-green-400',
  },
];

export default function TitaniumAgencies() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 400;
    scrollRef.current.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Titanium Agencies
          </h2>
        </div>

        {/* ── Carousel Container ── */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center hover:shadow-lg hover:border-gray-300 transition-all"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-md border border-gray-200 flex items-center justify-center hover:shadow-lg hover:border-gray-300 transition-all"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>

          {/* ── Scrollable Grid ── */}
          <div
            ref={scrollRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto scrollbar-hide"
          >
            {agencies.map((agency) => (
              <div
                key={agency.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-gray-200 transition-all duration-200 cursor-pointer group min-w-[280px]"
              >
                {/* Logo Box */}
                <div
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-xl border ${
                    agency.logoBorder ? 'border-gray-200' : 'border-gray-100'
                  } shadow-sm flex items-center justify-center p-2 bg-white flex-shrink-0 transition-all duration-200 group-hover:border-teal-400 group-hover:shadow-md`}
                >
                  <div
                    className={`w-full h-full rounded-lg ${agency.logoBg} flex items-center justify-center`}
                  >
                    <span
                      className={`text-lg md:text-xl font-bold ${agency.logoColor}`}
                    >
                      {agency.logoText}
                    </span>
                  </div>
                </div>

                {/* Meta-Info Stack */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm md:text-base font-bold text-slate-800 truncate group-hover:text-teal-600 transition-colors duration-200">
                    {agency.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                    <span className="text-xs md:text-sm text-gray-500 truncate">
                      {agency.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState } from 'react';

export default function CategoryQuickLinks() {
  const [activeTab, setActiveTab] = useState<'Homes' | 'Plots' | 'Commercial'>('Homes');

  const tabs = ['Homes', 'Plots', 'Commercial'] as const;

  const categoryData = {
    Homes: [
      'On Instalments Houses',
      '5 Marla Houses',
      '10 Marla Houses',
      '1 Bedroom Flats',
      'Low Price All Homes',
      'Luxury Houses',
      'Farm Houses',
    ],
    Plots: [
      '5 Marla Plots',
      '10 Marla Plots',
      '1 Kanal Plots',
      'Commercial Plots',
      'Residential Plots',
      'File Plots',
      'Plot Files',
    ],
    Commercial: [
      'Offices',
      'Shops',
      'Warehouses',
      'Factories',
      'Plazas',
      'Commercial Buildings',
      'Showrooms',
    ],
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
          Browse by Property Type
        </h2>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8 bg-white rounded-lg p-1 shadow-sm max-w-md">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-3 text-sm font-semibold rounded-md transition-all ${
                activeTab === tab
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {categoryData[activeTab].map((category, index) => (
            <button
              key={index}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md hover:border-emerald-500 border-2 border-transparent transition-all group"
            >
              <span className="text-sm font-medium text-gray-700 group-hover:text-emerald-700 transition-colors">
                {category}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { Home, MapPin, Building2, ChevronRight } from 'lucide-react';

export default function BrowseProperties() {
  const categories = [
    {
      id: 'homes',
      icon: Home,
      title: 'Homes',
      items: [
        '5 Marla Houses',
        '10 Marla Houses',
        '3 Marla Houses',
        'New Houses',
        'Low Price All Homes',
        'Small Houses',
      ],
    },
    {
      id: 'plots',
      icon: MapPin,
      title: 'Plots',
      items: [
        '5 Marla Residential Plots',
        '10 Marla Residential Plots',
        '3 Marla Residential Plots',
        'On Instalments Plots',
        'On Instalments Schemes',
        'With Possession Plots',
      ],
    },
    {
      id: 'commercial',
      icon: Building2,
      title: 'Commercial',
      items: [
        'Small Offices',
        'New Offices',
        'On Instalments Shops',
        'Small Shops',
        'New Shops',
        'Running Shops',
      ],
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 tracking-tight">
          Browse Properties
        </h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.id}
                className="bg-white rounded-xl border border-gray-100 shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                {/* Column Header */}
                <div className="flex items-center space-x-2.5 p-4 border-b border-gray-100">
                  <div className="p-1.5 rounded-lg bg-emerald-50">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {category.title}
                  </h3>
                </div>

                {/* Sub-Tabs — light gray → dark slate when active */}
                <div className="flex space-x-6 px-4 py-3 border-b border-gray-100">
                  {['Popular', 'Type', 'Area Size'].map((tab, index) => (
                    <button
                      key={tab}
                      className={`text-sm font-medium transition-colors duration-150 relative pb-1 ${
                        index === 0
                          ? 'text-gray-900 font-semibold'
                          : 'text-gray-400 hover:text-gray-700'
                      }`}
                    >
                      {tab}
                      {index === 0 && (
                        <span className="absolute -bottom-[3px] left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
                      )}
                    </button>
                  ))}
                </div>

                {/* Property Grid */}
                <div className="p-4 relative">
                  <div className="grid grid-cols-2 gap-2.5">
                    {category.items.map((item, index) => (
                      <button
                        key={index}
                        className="bg-gray-50/80 border border-gray-100 rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-100 hover:border-gray-300 hover:text-gray-800 hover:shadow-sm transition-all duration-150 text-left truncate"
                        title={item}
                      >
                        {item}
                      </button>
                    ))}
                  </div>

                  {/* Right Arrow Slider Button — positioned on grid edge */}
                  <button
                    className="absolute -right-1 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full p-1.5 shadow-md hover:shadow-lg hover:border-emerald-300 hover:text-emerald-600 transition-all duration-150"
                    aria-label="Show more options"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center items-center space-x-2 pb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 shadow-sm shadow-emerald-300/50"></span>
                  <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

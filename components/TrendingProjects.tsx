'use client';

import { useRef } from 'react';
import { ChevronRight, TrendingUp, Building2, Ruler } from 'lucide-react';

const projects = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'HOT',
    price: 'PKR 2.88 Crore to 32.1 Crore',
    title: 'Zameen Arx, Lahore',
    location: 'Lahore, CBD Punjab (PCBDDA)',
    types: 'Flats, Penthouse, Offices, Commercial',
    area: '270 sqft to 4376 sqft',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'HOT',
    price: 'PKR 1.5 Crore to 8.5 Crore',
    title: 'Bahria Town Phase 8, Islamabad',
    location: 'Islamabad, Bahria Town',
    types: 'Houses, Flats, Plots, Commercial',
    area: '5 Marla to 2 Kanal',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'NEW',
    price: 'PKR 85 Lac to 3.2 Crore',
    title: 'DHA City, Karachi',
    location: 'Karachi, DHA City Authority',
    types: 'Plots, Houses, Commercial',
    area: '120 sqyd to 500 sqyd',
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'HOT',
    price: 'PKR 1.2 Crore to 5.5 Crore',
    title: 'Gulberg Greens, Islamabad',
    location: 'Islamabad, Gulberg',
    types: 'Farm Houses, Villas, Plots',
    area: '4 Kanal to 10 Kanal',
  },
  {
    id: 5,
    image:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'NEW',
    price: 'PKR 45 Lac to 1.8 Crore',
    title: 'Lake City, Lahore',
    location: 'Lahore, Lake City Enclave',
    types: 'Houses, Plots, Villas',
    area: '3 Marla to 1 Kanal',
  },
  {
    id: 6,
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    badge: 'HOT',
    price: 'PKR 3.5 Crore to 12.8 Crore',
    title: 'Park View Villas, Lahore',
    location: 'Lahore, DHA Phase 6',
    types: 'Villas, Flats, Penthouse',
    area: '500 sqft to 3500 sqft',
  },
];

export default function TrendingProjects() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12">
      <div className="bg-[#F0F6FA] rounded-3xl py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* ── Section Header ── */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Trending Projects
            </h2>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-semibold rounded-full">
              <TrendingUp className="w-4 h-4 stroke-[2.5]" />
              Trending
            </span>
          </div>
          <a
            href="#"
            className="text-blue-600 font-medium text-sm hover:underline"
          >
            View All {'>'}
          </a>
        </div>

        {/* ── Carousel ── */}
        <div className="relative">
          {/* Scrollable track */}
          <div
            ref={scrollRef}
            className="overflow-x-auto flex gap-6 scrollbar-hide pb-2"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex-shrink-0 w-[280px] sm:w-[340px] md:w-[380px] bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                {/* Image with Badge */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded">
                    {project.badge}
                  </span>
                </div>

                {/* Content Stack */}
                <div className="p-5">
                  {/* 1. Price */}
                  <p className="text-lg font-bold text-gray-900 leading-tight mb-1.5">
                    {project.price}
                  </p>

                  {/* 2. Title */}
                  <h3 className="text-base font-semibold text-gray-900 leading-snug mb-1">
                    {project.title}
                  </h3>

                  {/* 3. Location */}
                  <p className="text-sm text-gray-500 truncate mb-3">
                    {project.location}
                  </p>

                  {/* 4. Property Types */}
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
                    <Building2 className="w-4 h-4 flex-shrink-0 stroke-[1.5]" />
                    <span className="truncate">{project.types}</span>
                  </div>

                  {/* 5. Area Range */}
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 pt-3 border-t border-gray-100">
                    <Ruler className="w-4 h-4 flex-shrink-0 stroke-[1.5]" />
                    <span>{project.area}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Arrow Button */}
          <button
            onClick={scrollRight}
            aria-label="Scroll right"
            className="absolute -right-5 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:shadow-xl hover:scale-105 transition-all duration-200 z-10"
          >
            <ChevronRight className="w-5 h-5 text-emerald-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
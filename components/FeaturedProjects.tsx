'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function FeaturedProjects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'HOT',
      price: 'PKR 2.88 Crore to 32.1 Crore',
      title: 'Zameen Arx, Lahore',
      types: 'Flats, Penthouse, Offices',
      area: '270 sqft to 4376 sqft',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'HOT',
      price: 'PKR 1.5 Crore to 8.5 Crore',
      title: 'Bahria Town Phase 8, Islamabad',
      types: 'Houses, Flats, Plots',
      area: '5 Marla to 2 Kanal',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'NEW',
      price: 'PKR 85 Lac to 3.2 Crore',
      title: 'DHA City, Karachi',
      types: 'Plots, Houses, Commercial',
      area: '120 sqyd to 500 sqyd',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'HOT',
      price: 'PKR 1.2 Crore to 5.5 Crore',
      title: 'Gulberg Greens, Islamabad',
      types: 'Farm Houses, Villas',
      area: '4 Kanal to 10 Kanal',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      badge: 'NEW',
      price: 'PKR 45 Lac to 1.8 Crore',
      title: 'Lake City, Lahore',
      types: 'Houses, Plots',
      area: '3 Marla to 1 Kanal',
    },
  ];

  const scrollLeft = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : projects.length - 1));
  };

  const scrollRight = () => {
    setCurrentIndex((prev) => (prev < projects.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Trending Projects
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={scrollLeft}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={scrollRight}
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="w-full flex-shrink-0 px-2"
              >
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200">
                  {/* Image with Badge */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {project.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Price */}
                    <p className="text-emerald-700 font-bold text-lg mb-2">
                      {project.price}
                    </p>

                    {/* Title */}
                    <h3 className="text-gray-900 font-semibold text-lg mb-1">
                      {project.title}
                    </h3>

                    {/* Types */}
                    <p className="text-gray-600 text-sm mb-3">
                      {project.types}
                    </p>

                    {/* Area */}
                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-gray-500 text-sm">
                        {project.area}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-emerald-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

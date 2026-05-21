'use client';

import clsx from 'clsx';
import { Building2, Calculator, Home, MapPin, TrendingUp, Ruler } from 'lucide-react';

export default function ExploreTools() {
  const tools = [
    {
      icon: Building2,
      title: 'New Projects',
      subtext: 'The best investment opportunities',
      bgClass: 'bg-yellow-100',
      iconColor: 'text-orange-600',
    },
    {
      icon: Home,
      title: 'Construction Cost Calculator',
      subtext: 'Get construction cost estimate',
      bgClass: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      icon: Calculator,
      title: 'Home Loan Calculator',
      subtext: 'Find affordable loan packages',
      bgClass: 'bg-green-100',
      iconColor: 'text-green-600',
    },
    {
      icon: MapPin,
      title: 'Plot Finder',
      subtext: 'Find plots in any housing society',
      bgClass: 'bg-teal-100',
      iconColor: 'text-teal-600',
    },
    {
      icon: TrendingUp,
      title: 'Property Index',
      subtext: 'Track changes in real estate prices',
      bgClass: 'bg-indigo-100',
      iconColor: 'text-blue-600',
    },
    {
      icon: Ruler,
      title: 'Area Unit Converter',
      subtext: 'Convert any area unit instantly',
      bgClass: 'bg-cyan-100',
      iconColor: 'text-teal-600',
    },
  ];

  return (
    <section className={clsx('py-12', 'bg-white')}>
      <div className={clsx('max-w-7xl', 'mx-auto', 'px-4', 'sm:px-6', 'lg:px-8')}>
        {/* Section Heading */}
        <h2 className={clsx('text-2xl', 'md:text-3xl', 'font-bold', 'text-gray-900', 'mb-8')}>
         Explore more on Real EstatePortal
        </h2>

        {/* Grid Layout */}
        <div className={clsx('grid', 'grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-4', 'gap-6')}>
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <button
                key={index}
                className={clsx('flex', 'items-start', 'space-x-4', 'p-4', 'rounded-xl', 'hover:shadow-md', 'hover:scale-[1.02]', 'transition-all', 'duration-200', 'group')}
              >
                {/* Icon Box */}
                <div
                  className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${tool.bgClass}`}
                >
                  <Icon className={`w-8 h-8 ${tool.iconColor}`} />
                </div>

                {/* Text Block */}
                <div className={clsx('text-left', 'flex-1')}>
                  <h3 className={clsx('font-bold', 'text-slate-800', 'group-hover:text-emerald-600', 'group-hover:underline', 'transition-colors')}>
                    {tool.title}
                  </h3>
                  <p className={clsx('text-sm', 'text-gray-500', 'mt-1')}>
                    {tool.subtext}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

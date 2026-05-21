'use client';

import { Newspaper, BookOpen, MessageSquare, ChevronRight, Calendar } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    headline: 'RUDA acquiring land for Sports City project in Lahore',
    date: '21 May 2026',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    headline: 'CDA approves new housing scheme for low-income groups',
    date: '20 May 2026',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    headline: 'Karachi development authority launches beachfront project',
    date: '19 May 2026',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    headline: 'Islamabad property prices see 12% quarterly increase',
    date: '18 May 2026',
  },
];

const blogPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    title: 'The Webinar That Shows Where Pakistan\'s Real Estate Market is Heading in 2026',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    title: 'Karachi Living, Finally Done Right — Inside DHA\'s New Master Plan',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    title: 'Smart City Lahore: How Technology is Reshaping Pakistan\'s Real Estate',
  },
];

const forumCategories = [
  {
    id: 1,
    title: 'Buying Property',
    topics: '11k Topics',
    newTopics: '2 New Topics',
    isHot: true,
  },
  {
    id: 2,
    title: 'Renting Property',
    topics: '8.5k Topics',
    newTopics: '1 New Topic',
    isHot: false,
  },
  {
    id: 3,
    title: 'Property Investment',
    topics: '6.2k Topics',
    newTopics: '3 New Topics',
    isHot: true,
  },
  {
    id: 4,
    title: 'Legal & Documentation',
    topics: '4.1k Topics',
    newTopics: '0 New Topics',
    isHot: false,
  },
  {
    id: 5,
    title: 'Construction & Renovation',
    topics: '3.7k Topics',
    newTopics: '1 New Topic',
    isHot: false,
  },
];

export default function CommunityPortal() {
  return (
    <section className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Section Heading ── */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10">
          RealEstatePortal Community
        </h2>

        {/* ── 3-Column Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ════════════════════════════════════════ */}
          {/* COLUMN 1: NEWS */}
          {/* ════════════════════════════════════════ */}
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-slate-800">News</h3>
              </div>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-0.5">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* News Feed */}
            <div className="space-y-4">
              {newsItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 group cursor-pointer"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.headline}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0 transition-transform duration-200 group-hover:scale-105"
                  />
                  {/* Text Stack */}
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-gray-800 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200">
                      {item.headline}
                    </h4>
                    <div className="flex items-center gap-1 mt-1.5 text-gray-400">
                      <Calendar className="w-3 h-3" />
                      <span className="text-xs">{item.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ════════════════════════════════════════ */}
          {/* COLUMN 2: BLOGS */}
          {/* ════════════════════════════════════════ */}
          <div className="lg:col-span-1">
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-slate-800">Blogs</h3>
              </div>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-0.5">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Blog Cards */}
            <div className="space-y-5">
              {blogPosts.map((post) => (
                <div
                  key={post.id}
                  className="group cursor-pointer"
                >
                  {/* Image */}
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-36 rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  {/* Title */}
                  <h4 className="text-sm font-bold text-gray-800 mt-3 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200">
                    {post.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>

          {/* ════════════════════════════════════════ */}
          {/* COLUMN 3: FORUMS */}
          {/* ════════════════════════════════════════ */}
          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-slate-800">Forums</h3>
              </div>
              <a href="#" className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-0.5">
                View All <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Forum Topics List */}
            <div className="space-y-3">
              {forumCategories.map((category) => (
                <div
                  key={category.id}
                  className="p-3.5 rounded-xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <h4 className="text-sm font-semibold text-slate-800 italic group-hover:text-emerald-600">
                    {category.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{category.topics}</span>
                    {category.isHot && (
                      <span className="text-[10px] font-semibold text-white bg-red-500 px-2 py-0.5 rounded-full">
                        • HOT
                      </span>
                    )}
                  </div>
                  {category.newTopics !== '0 New Topics' && (
                    <span className="text-[11px] font-medium text-emerald-600 mt-0.5 block">
                      {category.newTopics}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
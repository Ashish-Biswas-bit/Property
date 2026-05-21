'use client';

import { useState } from 'react';
import { ChevronDown, Search, Plus, Settings, User, Home, Menu, X } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* ════════════════════════════════════════ */}
      {/* ROW 1: TOP UTILITY BAR (Deep Green)    */}
      {/* ════════════════════════════════════════ */}
      <div className="bg-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-12">
          {/* ── Left: Navigation Links ── */}
          <div className="hidden lg:flex items-center gap-5 text-[13px] font-semibold">
            <Home className="w-4 h-4" />
            <a href="#" className="hover:text-emerald-200 transition-colors">PROPERTIES</a>
            <a href="#" className="hover:text-emerald-200 transition-colors relative flex items-center gap-1">
              PROPERTY BLOCKS
              <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded ml-1 leading-none">NEW</span>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">AREA GUIDES</a>
            <a href="#" className="hover:text-emerald-200 transition-colors flex items-center gap-1">
              TOOLS
              <ChevronDown className="w-3 h-3" />
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors flex items-center gap-1">
              MORE
              <ChevronDown className="w-3 h-3" />
            </a>
          </div>

          {/* ── Left: Mobile Logo (visible on mobile only) ── */}
          <div className="lg:hidden flex items-center">
            <span className="text-base font-bold tracking-tight">RealEstatePortal</span>
          </div>

          {/* ── Right: Tools ── */}
          <div className="flex items-center gap-3">
            {/* Property ID Search */}
            <div className="hidden sm:flex items-center bg-white/15 rounded-md overflow-hidden border border-white/20">
              <input
                type="text"
                placeholder="Property ID"
                className="bg-transparent text-white placeholder-white/60 text-xs px-3 py-1.5 w-24 focus:outline-none"
              />
              <button className="px-2 py-1.5 hover:bg-white/10 transition-colors">
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* + Add Property Button */}
            <button className="hidden sm:flex items-center gap-1.5 bg-white text-emerald-700 font-bold text-xs px-3.5 py-1.5 rounded-md hover:bg-emerald-50 transition-colors">
              <Plus className="w-3.5 h-3.5" />
              Add Property
            </button>

            {/* اردو */}
            <button className="text-white text-sm font-semibold hover:text-emerald-200 transition-colors">
              اردو
            </button>

            {/* Settings */}
            <button className="hidden sm:flex p-1 text-white hover:text-emerald-200 transition-colors">
              <Settings className="w-4 h-4" />
            </button>

            {/* User */}
            <button className="p-1 text-white hover:text-emerald-200 transition-colors">
              <User className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-1 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════ */}
      {/* ROW 2: MAIN BRANDING & CATEGORY ROW    */}
      {/* ════════════════════════════════════════ */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* ── Left: Logo ── */}
          <div className="flex flex-col leading-tight">
            <span className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">
              Real Estate Portal
            </span>
            <span className="text-[10px] md:text-[11px] font-medium text-orange-500 tracking-wide">
              Har Pata, Humain Pata Hai
            </span>
          </div>

          {/* ── Right: Navigation Links ── */}
          <div className="hidden lg:flex items-center gap-5 text-sm font-semibold">
            <a href="#" className="text-slate-700 hover:text-emerald-600 transition-colors flex items-center gap-1">
              BUY <ChevronDown className="w-3 h-3" />
            </a>
            <a href="#" className="text-emerald-600 hover:text-emerald-700 transition-colors font-bold">
              HOMES
            </a>
            <a href="#" className="text-slate-700 hover:text-emerald-600 transition-colors">
              PLOTS
            </a>
            <a href="#" className="text-slate-700 hover:text-emerald-600 transition-colors">
              COMMERCIAL
            </a>

            <span className="text-gray-300 select-none">|</span>

            <a href="#" className="text-slate-700 hover:text-emerald-600 transition-colors">
              RENT
            </a>
            <a href="#" className="text-slate-700 hover:text-emerald-600 transition-colors">
              AGENTS
            </a>
            <a href="#" className="text-slate-700 hover:text-emerald-600 transition-colors">
              NEW PROJECTS
            </a>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════ */}
      {/* MOBILE DROPDOWN MENU                   */}
      {/* ════════════════════════════════════════ */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {/* Utility Links */}
            <div className="flex flex-wrap gap-2 pb-3 mb-3 border-b border-gray-100">
              <button className="text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full">
                + Add Property
              </button>
              <button className="text-xs font-semibold text-gray-600 px-3 py-1.5 rounded-full border border-gray-200">
                اردو
              </button>
            </div>

            {/* Main Nav */}
            {[
              { name: 'BUY', chevron: true },
              { name: 'HOMES', highlight: true },
              { name: 'PLOTS' },
              { name: 'COMMERCIAL' },
              { name: 'RENT' },
              { name: 'AGENTS' },
              { name: 'NEW PROJECTS' },
            ].map((link) => (
              <a
                key={link.name}
                href="#"
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  link.highlight
                    ? 'text-emerald-600 bg-emerald-50'
                    : 'text-slate-700 hover:bg-gray-50'
                }`}
              >
                <span>{link.name}</span>
                {link.chevron && <ChevronDown className="w-3.5 h-3.5 text-gray-400" />}
              </a>
            ))}

            {/* Utility Links (bottom) */}
            <div className="pt-3 mt-3 border-t border-gray-100 space-y-1">
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <Search className="w-4 h-4" /> Search by Property ID
              </a>
              <a href="#" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                <Settings className="w-4 h-4" /> Settings
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

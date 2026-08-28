import React, { useState } from 'react'
import { Search, Compass, Utensils, Coffee, Sparkles } from 'lucide-react'

export default function Header({ 
  activeSection, 
  setActiveSection, 
  onOpenSearch, 
  onOpenDrawer,
  totalItemsCount,
  foodCount,
  bevCount
}) {
  return (
    <header className="relative w-full pt-8 pb-4 px-4 sm:px-6 lg:px-8 border-b border-[#E5DFD7] bg-[#F6F4F0] bg-subtle-grain transition-colors">
      {/* Brand Arch Badge directly inspired by PDF Cover */}
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Farm to Table Illustration Badge */}
        <div className="inline-flex flex-col items-center mb-3">
          <div className="flex items-center gap-2 text-[#B88B4A] tracking-[0.25em] text-[11px] uppercase font-display font-semibold mb-1">
            <span className="h-px w-6 bg-[#B88B4A]/50"></span>
            <span>Farm To Table</span>
            <span className="h-px w-6 bg-[#B88B4A]/50"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#5C1D24] font-extrabold tracking-tight mb-1">
            CHERRIE BERRY
          </h1>

          <div className="flex items-center gap-3 text-[#8E662F] tracking-[0.3em] text-[11px] uppercase font-medium">
            <span>Coonoor</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B88B4A]"></span>
            <span>estd. 2022</span>
          </div>
        </div>

        {/* Action Controls & Search Trigger */}
        <div className="w-full mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#B88B4A]/20">
          {/* Section Filter Pills */}
          <nav aria-label="Menu section switcher" className="flex items-center gap-1.5 bg-[#ECE6DE] p-1 rounded-full border border-[#DDD5CA]">
            <button
              onClick={() => setActiveSection('all')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === 'all'
                  ? 'bg-[#5C1D24] text-white shadow-xs font-semibold'
                  : 'text-[#6C5D60] hover:text-[#281B1D] hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Menu</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeSection === 'all' ? 'bg-white/20 text-white' : 'bg-[#DDD5CA] text-[#4A3B3E]'}`}>
                {totalItemsCount}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('food')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === 'food'
                  ? 'bg-[#5C1D24] text-white shadow-xs font-semibold'
                  : 'text-[#6C5D60] hover:text-[#281B1D] hover:bg-white/60'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Food</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeSection === 'food' ? 'bg-white/20 text-white' : 'bg-[#DDD5CA] text-[#4A3B3E]'}`}>
                {foodCount}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('beverages')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === 'beverages'
                  ? 'bg-[#5C1D24] text-white shadow-xs font-semibold'
                  : 'text-[#6C5D60] hover:text-[#281B1D] hover:bg-white/60'
              }`}
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Beverages</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeSection === 'beverages' ? 'bg-white/20 text-white' : 'bg-[#DDD5CA] text-[#4A3B3E]'}`}>
                {bevCount}
              </span>
            </button>
          </nav>

          {/* Search & Drawer Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSearch}
              aria-label="Search menu items"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white text-[#4A3B3E] hover:text-[#281B1D] border border-[#DDD5CA] shadow-2xs text-xs sm:text-sm transition-all hover:border-[#5C1D24]"
            >
              <Search className="w-3.5 h-3.5 text-[#5C1D24]" />
              <span className="hidden sm:inline">Search items...</span>
              <span className="sm:hidden">Search</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#F6F4F0] text-[#5C1D24] rounded border border-[#DDD5CA]">
                /
              </kbd>
            </button>

            <button
              onClick={onOpenDrawer}
              aria-label="Open categories directory"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#5C1D24]/10 hover:bg-[#5C1D24]/20 text-[#5C1D24] border border-[#5C1D24]/30 text-xs sm:text-sm font-medium transition-all"
            >
              <Compass className="w-3.5 h-3.5 text-[#5C1D24]" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

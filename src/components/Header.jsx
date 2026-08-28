import React from 'react'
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
    <header className="relative w-full pt-8 pb-4 px-4 sm:px-6 lg:px-8 border-b border-[#D4A059]/20 bg-[#0E0D12]/90 backdrop-blur-md bg-subtle-grain transition-colors">
      {/* Brand Arch Badge directly inspired by PDF Cover */}
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Farm to Table Illustration Badge */}
        <div className="inline-flex flex-col items-center mb-3">
          <div className="flex items-center gap-2 text-[#D4A059] tracking-[0.3em] text-[11px] uppercase font-display font-semibold mb-1">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#D4A059]"></span>
            <span>Farm To Table</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#D4A059]"></span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F7F3EC] font-bold tracking-tight mb-1 drop-shadow-[0_2px_10px_rgba(212,160,89,0.15)]">
            CHERRIE BERRY
          </h1>

          <div className="flex items-center gap-3 text-[#A8783B] tracking-[0.3em] text-[11px] uppercase font-medium">
            <span>Coonoor</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4A059] shadow-[0_0_6px_#D4A059]"></span>
            <span>estd. 2022</span>
          </div>
        </div>

        {/* Action Controls & Search Trigger */}
        <div className="w-full mt-5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D4A059]/20">
          {/* Section Filter Pills */}
          <nav aria-label="Menu section switcher" className="flex items-center gap-1.5 bg-[#14121A] p-1 rounded-full border border-[#272332]">
            <button
              onClick={() => setActiveSection('all')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === 'all'
                  ? 'bg-gradient-to-r from-[#D4A059] to-[#C28C47] text-[#0B0B0E] font-semibold shadow-md shadow-[#D4A059]/25 scale-102'
                  : 'text-[#9E9388] hover:text-[#F7F3EC] hover:bg-[#1D1A26]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full Menu</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${activeSection === 'all' ? 'bg-[#0B0B0E]/30 text-[#0B0B0E]' : 'bg-[#221E2C] text-[#9E9388]'}`}>
                {totalItemsCount}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('food')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === 'food'
                  ? 'bg-gradient-to-r from-[#D4A059] to-[#C28C47] text-[#0B0B0E] font-semibold shadow-md shadow-[#D4A059]/25 scale-102'
                  : 'text-[#9E9388] hover:text-[#F7F3EC] hover:bg-[#1D1A26]'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Food</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${activeSection === 'food' ? 'bg-[#0B0B0E]/30 text-[#0B0B0E]' : 'bg-[#221E2C] text-[#9E9388]'}`}>
                {foodCount}
              </span>
            </button>

            <button
              onClick={() => setActiveSection('beverages')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                activeSection === 'beverages'
                  ? 'bg-gradient-to-r from-[#D4A059] to-[#C28C47] text-[#0B0B0E] font-semibold shadow-md shadow-[#D4A059]/25 scale-102'
                  : 'text-[#9E9388] hover:text-[#F7F3EC] hover:bg-[#1D1A26]'
              }`}
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Beverages</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${activeSection === 'beverages' ? 'bg-[#0B0B0E]/30 text-[#0B0B0E]' : 'bg-[#221E2C] text-[#9E9388]'}`}>
                {bevCount}
              </span>
            </button>
          </nav>

          {/* Search & Drawer Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSearch}
              aria-label="Search menu items"
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16141C] hover:bg-[#1F1C28] text-[#DDD6CE] hover:text-[#F7F3EC] border border-[#2B2636] shadow-xs text-xs sm:text-sm transition-all hover:border-[#D4A059]/50"
            >
              <Search className="w-3.5 h-3.5 text-[#D4A059]" />
              <span className="hidden sm:inline">Search items...</span>
              <span className="sm:hidden">Search</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0B0B0E] text-[#D4A059] rounded border border-[#2D2838]">
                /
              </kbd>
            </button>

            <button
              onClick={onOpenDrawer}
              aria-label="Open categories directory"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4A059]/15 hover:bg-[#D4A059]/25 text-[#E5AD67] border border-[#D4A059]/40 text-xs sm:text-sm font-medium transition-all"
            >
              <Compass className="w-3.5 h-3.5 text-[#D4A059]" />
              <span>Index</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}


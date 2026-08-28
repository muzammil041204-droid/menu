import React, { useRef, useEffect } from 'react'

export default function CategoryNav({ 
  categories, 
  activeCategory, 
  onSelectCategory 
}) {
  const scrollContainerRef = useRef(null)

  // Auto scroll the active pill into view
  useEffect(() => {
    if (!scrollContainerRef.current) return
    const activeEl = scrollContainerRef.current.querySelector(`[data-cat-id="${activeCategory}"]`)
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest'
      })
    }
  }, [activeCategory])

  return (
    <div className="sticky top-0 z-30 w-full bg-[#0E0D12]/95 backdrop-blur-xl border-b border-[#252130] shadow-lg shadow-black/40 py-2.5 transition-all">
      <div className="max-w-6xl mx-auto px-4 relative">
        {/* Horizontal Scrolling Pill List */}
        <div 
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 px-1 scroll-smooth"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                data-cat-id={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-1.5 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4A059] to-[#C58E49] text-[#0B0B0E] border-[#E5AD67] font-semibold shadow-md shadow-[#D4A059]/25 scale-102'
                    : 'bg-[#15131B] text-[#9E9388] border-[#252130] hover:border-[#D4A059]/40 hover:text-[#F7F3EC]'
                }`}
              >
                <span>{cat.name}</span>
                <span 
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive 
                      ? 'bg-[#0B0B0E]/30 text-[#0B0B0E]' 
                      : 'bg-[#221E2C] text-[#8C8176]'
                  }`}
                >
                  {cat.items.length}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}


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
    <div className="sticky top-0 z-30 w-full bg-[#F6F4F0]/95 backdrop-blur-md border-b border-[#E5DFD7] shadow-2xs py-2.5 transition-all">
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
                    ? 'bg-[#5C1D24] text-white border-[#5C1D24] shadow-xs scale-102 font-semibold'
                    : 'bg-white text-[#6C5D60] border-[#E5DFD7] hover:border-[#5C1D24] hover:text-[#281B1D]'
                }`}
              >
                <span>{cat.name}</span>
                <span 
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive 
                      ? 'bg-[#B88B4A] text-white font-bold' 
                      : 'bg-[#ECE6DE] text-[#6C5D60]'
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

import React, { useEffect } from 'react'
import { X, BookOpen, Utensils, Coffee, ChevronRight } from 'lucide-react'

export default function CategoryDrawer({ 
  isOpen, 
  onClose, 
  sections, 
  activeCategory, 
  onSelectCategory 
}) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Drawer Panel */}
      <div className="relative w-full max-w-sm sm:max-w-md bg-[#131118] h-full shadow-2xl border-l border-[#D4A059]/30 z-10 flex flex-col transform transition-transform duration-300 ease-out text-[#DDD6CE]">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#2A2536] bg-[#181622]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#D4A059]" />
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#F7F3EC]">
              Menu Directory
            </h3>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close drawer"
            className="p-1.5 rounded-full text-[#9E9388] hover:text-[#F7F3EC] hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body - Categorized lists */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {sections.map((section) => (
            <div key={section.id} className="space-y-2.5">
              <div className="flex items-center gap-2 pb-1 border-b border-[#D4A059]/25">
                {section.id === 'food' ? (
                  <Utensils className="w-4 h-4 text-[#D4A059]" />
                ) : (
                  <Coffee className="w-4 h-4 text-[#D4A059]" />
                )}
                <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-[#D4A059]">
                  {section.title}
                </h4>
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {section.categories.map((cat) => {
                  const isActive = activeCategory === cat.id
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onSelectCategory(cat.id)
                        onClose()
                      }}
                      className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl text-left transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#D4A059] to-[#C28C47] text-[#0B0B0E] font-semibold shadow-md'
                          : 'hover:bg-[#1D1A27] text-[#DDD6CE]'
                      }`}
                    >
                      <div className="flex flex-col min-w-0 pr-2">
                        <span className="font-serif font-semibold text-xs sm:text-sm leading-snug">
                          {cat.name}
                        </span>
                        <span className={`text-[10px] font-sans ${isActive ? 'text-[#0B0B0E]/80' : 'text-[#8A8075]'}`}>
                          Menu Page {cat.page}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-[#0B0B0E]/25 text-[#0B0B0E]' : 'bg-[#252030] text-[#D4A059]'
                        }`}>
                          {cat.items.length}
                        </span>
                        <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#0B0B0E]' : 'text-[#D4A059]/60'}`} />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Drawer Footer */}
        <div className="p-3.5 border-t border-[#2A2536] bg-[#181622] text-center">
          <p className="text-xs text-[#9E9388] font-serif">
            Cherrie Berry Coonoor • 19 Categories
          </p>
        </div>
      </div>
    </div>
  )
}


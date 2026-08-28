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
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Drawer Panel */}
      <div className="relative w-full max-w-sm sm:max-w-md bg-[#FFFDF9] h-full shadow-2xl border-l border-[#E5DFD7] z-10 flex flex-col transform transition-transform duration-300 ease-out">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#E5DFD7] bg-[#F6F4F0]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#5C1D24]" />
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#281B1D]">
              Menu Directory
            </h3>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close drawer"
            className="p-1.5 rounded-full text-[#6C5D60] hover:text-[#281B1D] hover:bg-black/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body - Categorized lists */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {sections.map((section) => (
            <div key={section.id} className="space-y-2.5">
              <div className="flex items-center gap-2 pb-1 border-b border-[#5C1D24]/20">
                {section.id === 'food' ? (
                  <Utensils className="w-4 h-4 text-[#5C1D24]" />
                ) : (
                  <Coffee className="w-4 h-4 text-[#5C1D24]" />
                )}
                <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-[#B88B4A]">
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
                          ? 'bg-[#5C1D24] text-white shadow-2xs font-semibold'
                          : 'hover:bg-[#F6F4F0] text-[#281B1D]'
                      }`}
                    >
                      <div className="flex flex-col min-w-0 pr-2">
                        <span className="font-serif font-bold text-xs sm:text-sm leading-snug">
                          {cat.name}
                        </span>
                        <span className={`text-[10px] font-sans ${isActive ? 'text-[#E5DFD7]' : 'text-[#6C5D60]'}`}>
                          Menu Page {cat.page}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                          isActive ? 'bg-[#B88B4A] text-white' : 'bg-[#ECE6DE] text-[#5C1D24]'
                        }`}>
                          {cat.items.length}
                        </span>
                        <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#5C1D24]/60'}`} />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Drawer Footer */}
        <div className="p-3.5 border-t border-[#E5DFD7] bg-[#F6F4F0] text-center">
          <p className="text-xs text-[#6C5D60] font-serif">
            Cherrie Berry Coonoor • 19 Categories
          </p>
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import MenuItem from './MenuItem'

export default function MenuSection({ category, highlightedItemId }) {
  return (
    <section
      id={`cat-${category.id}`}
      data-section-id={category.id}
      className="scroll-mt-24 my-6 sm:my-10"
    >
      <div className="menu-frame rounded-2xl p-4 sm:p-7 md:p-8 transition-all duration-300 hover:border-[#D4A059]/40">
        {/* Category Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 mb-5 border-b border-[#D4A059]/25">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#F7F3EC] tracking-tight">
              {category.name}
            </h2>
            <span className="text-xs font-mono text-[#D4A059] bg-[#1C1825] px-2.5 py-0.5 rounded-full border border-[#D4A059]/30">
              {category.items.length} {category.items.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="text-[11px] uppercase tracking-widest text-[#D4A059]/80 font-display font-medium">
            Original Menu • Page {category.page}
          </div>
        </div>

        {/* 2-Column Responsive Item Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-3 sm:gap-y-4">
          {category.items.map((item) => (
            <MenuItem 
              key={item.id} 
              item={item} 
              isHighlighted={highlightedItemId === item.id} 
            />
          ))}
        </div>
      </div>
    </section>
  )
}


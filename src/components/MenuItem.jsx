import React from 'react'

export default function MenuItem({ item, isHighlighted }) {
  const hasOptions = item.priceOptions && item.priceOptions.length > 0

  return (
    <article 
      id={`item-${item.id}`}
      className={`group relative p-3 sm:p-4 rounded-xl transition-all duration-200 ${
        isHighlighted
          ? 'bg-[#5C1D24]/10 ring-2 ring-[#5C1D24] shadow-md'
          : 'hover:bg-[#FAF6F0] hover:shadow-2xs'
      }`}
    >
      {/* Top row: Item Name + Dotted Leader + Price */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
        <div className="flex items-baseline min-w-0 pr-2">
          <h3 className="text-base sm:text-lg font-serif font-bold text-[#281B1D] leading-snug tracking-tight group-hover:text-[#5C1D24] transition-colors">
            {item.name}
          </h3>
        </div>

        {/* Dotted leader on desktop/tablet */}
        <div className="hidden sm:block dotted-leader"></div>

        {/* Price display */}
        {!hasOptions ? (
          <div className="flex-shrink-0 pt-0.5 sm:pt-0">
            <span className="font-price font-semibold text-sm sm:text-base text-[#5C1D24] tracking-tight bg-[#F7F2EC] sm:bg-transparent px-2.5 py-0.5 sm:p-0 rounded-md border border-[#E5DFD7] sm:border-0 inline-block">
              {item.price}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5 mt-1 sm:mt-0 flex-shrink-0">
            {item.priceOptions.map((opt, i) => (
              <span 
                key={i}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F5EFE7] text-xs font-price text-[#281B1D] border border-[#E5DFD7]"
              >
                <span className="font-sans font-medium text-[#6C5D60]">{opt.label}:</span>
                <strong className="font-semibold text-[#5C1D24]">{opt.price}</strong>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Description row (if present in PDF) */}
      {item.description && (
        <p className="mt-1 text-xs sm:text-sm text-[#6C5D60] font-sans leading-relaxed italic">
          ({item.description})
        </p>
      )}
    </article>
  )
}

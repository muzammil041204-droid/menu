import React from 'react'

export default function MenuItem({ item, isHighlighted }) {
  const hasOptions = item.priceOptions && item.priceOptions.length > 0

  return (
    <article 
      id={`item-${item.id}`}
      className={`group relative p-3 sm:p-4 rounded-xl transition-all duration-200 ${
        isHighlighted
          ? 'bg-[#D4A059]/20 ring-2 ring-[#D4A059] shadow-lg shadow-[#D4A059]/15'
          : 'hover:bg-[#1A1822] hover:shadow-xs'
      }`}
    >
      {/* Top row: Item Name + Dotted Leader + Price */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
        <div className="flex items-baseline min-w-0 pr-2">
          <h3 className="text-base sm:text-lg font-serif font-semibold text-[#F7F3EC] leading-snug tracking-tight group-hover:text-[#E5AD67] transition-colors">
            {item.name}
          </h3>
        </div>

        {/* Dotted leader on desktop/tablet */}
        <div className="hidden sm:block dotted-leader"></div>

        {/* Price display */}
        {!hasOptions ? (
          <div className="flex-shrink-0 pt-0.5 sm:pt-0">
            <span className="font-price font-semibold text-sm sm:text-base text-[#E5AD67] tracking-tight bg-[#191622] sm:bg-transparent px-2.5 py-0.5 sm:p-0 rounded-md border border-[#332C42] sm:border-0 inline-block">
              {item.price}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap gap-1.5 mt-1 sm:mt-0 flex-shrink-0">
            {item.priceOptions.map((opt, i) => (
              <span 
                key={i}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#191622] text-xs font-price text-[#DDD6CE] border border-[#332C42]"
              >
                <span className="font-sans font-medium text-[#9E9388]">{opt.label}:</span>
                <strong className="font-semibold text-[#E5AD67]">{opt.price}</strong>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Description row (if present in PDF) */}
      {item.description && (
        <p className="mt-1 text-xs sm:text-sm text-[#9E9388] font-sans leading-relaxed italic">
          ({item.description})
        </p>
      )}
    </article>
  )
}


import React, { useState, useEffect, useRef } from 'react'
import { Search, X, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react'

export default function SearchModal({ 
  isOpen, 
  onClose, 
  allCategories, 
  onSelectItem 
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery('')
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  // Flatten all items with category info
  const allItems = allCategories.flatMap(cat => 
    cat.items.map(item => ({
      ...item,
      categoryName: cat.name,
      categoryId: cat.id
    }))
  )

  const cleanQuery = query.toLowerCase().trim()
  const results = cleanQuery === '' 
    ? [] 
    : allItems.filter(item => {
        const nameMatch = item.name.toLowerCase().includes(cleanQuery)
        const descMatch = (item.description || '').toLowerCase().includes(cleanQuery)
        const catMatch = item.categoryName.toLowerCase().includes(cleanQuery)
        return nameMatch || descMatch || catMatch
      })

  const popularSearches = ['Paneer', 'Avocado', 'Truffle', 'Sushi', 'Tiramisu', 'Mocktail', 'Chai', 'Pizza', 'Dim Sum']

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 sm:pt-20 px-3 sm:px-4 bg-black/80 backdrop-blur-xs animate-in fade-in duration-150">
      {/* Click outside to close */}
      <div className="fixed inset-0" onClick={onClose}></div>

      <div className="relative w-full max-w-2xl bg-[#131118] rounded-2xl shadow-2xl border border-[#D4A059]/30 overflow-hidden z-10 flex flex-col max-h-[85vh] text-[#DDD6CE]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#2A2536] bg-[#181622]">
          <Search className="w-5 h-5 text-[#D4A059] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all 173 menu items, ingredients..."
            className="w-full bg-transparent text-[#F7F3EC] placeholder-[#786E64] text-base sm:text-lg focus:outline-hidden font-sans"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-[#9E9388] hover:text-[#F7F3EC] hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="text-xs px-2.5 py-1 rounded-lg bg-[#252130] text-[#D4A059] font-mono hover:bg-[#322C40]"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Chips when empty */}
        {cleanQuery === '' && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4A059] mb-3 font-display">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A059]" />
              <span>Popular Categories & Ingredients</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-3 py-1.5 text-xs rounded-full bg-[#1C1A26] hover:bg-[#D4A059] hover:text-[#0B0B0E] text-[#DDD6CE] border border-[#2D283A] transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results List */}
        {cleanQuery !== '' && (
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 divide-y divide-[#252030]">
            {results.length > 0 ? (
              results.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectItem(item.categoryId, item.id)
                    onClose()
                  }}
                  className="w-full text-left p-3 rounded-xl hover:bg-[#1C1A26] transition-colors flex items-start justify-between gap-3 group"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-sm bg-[#252030] text-[#D4A059] border border-[#D4A059]/20 tracking-wider">
                        {item.categoryName}
                      </span>
                    </div>
                    <h4 className="font-serif font-bold text-sm sm:text-base text-[#F7F3EC] group-hover:text-[#E5AD67] leading-snug">
                      {item.name}
                    </h4>
                    {item.description && (
                      <p className="text-xs text-[#9E9388] italic leading-normal mt-0.5">
                        ({item.description})
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-1 flex-shrink-0 pt-1">
                    <span className="font-price font-semibold text-xs sm:text-sm text-[#E5AD67] whitespace-nowrap bg-[#1C1826] px-2 py-0.5 rounded-md border border-[#332C42]">
                      {item.price}
                    </span>
                    <span className="text-[10px] text-[#D4A059] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                      Jump <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              ))
            ) : (
              <div className="py-12 text-center text-[#9E9388]">
                <p className="text-base font-serif text-[#F7F3EC]">No items found for "{query}"</p>
                <p className="text-xs mt-1">Try checking your spelling or searching for items like pizza, pasta, salad, or chai.</p>
              </div>
            )}
          </div>
        )}

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-[#181622] border-t border-[#2A2536] flex items-center justify-between text-[11px] text-[#9E9388]">
          <span>{results.length > 0 ? `${results.length} item${results.length === 1 ? '' : 's'} found` : `${allItems.length} total items in menu`}</span>
          <span className="flex items-center gap-1 font-medium text-[#D4A059]">
            <CornerDownLeft className="w-3 h-3" /> Tap to jump to section
          </span>
        </div>
      </div>
    </div>
  )
}


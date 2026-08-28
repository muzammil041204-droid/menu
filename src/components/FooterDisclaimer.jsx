import React from 'react'

export default function FooterDisclaimer() {
  return (
    <footer className="w-full mt-16 bg-[#07070A] text-[#DDD6CE] border-t border-[#D4A059]/30 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center space-y-3">
        {/* Exact authoritative legal & service note from PDF */}
        <p className="text-xs sm:text-sm font-sans font-normal tracking-wide text-[#A89D91] leading-relaxed">
          Govt. Taxes as applicable. We levy 7% service charge. <span className="hidden sm:inline">|</span> <span className="block sm:inline mt-1 sm:mt-0">Please let us know if you have any food allergies or special requirements.</span>
        </p>

        <div className="pt-2 flex items-center justify-center gap-3 text-[11px] text-[#D4A059]/80 font-display uppercase tracking-widest">
          <span>Cherrie Berry</span>
          <span>•</span>
          <span>Farm To Table</span>
          <span>•</span>
          <span>Coonoor</span>
        </div>
      </div>
    </footer>
  )
}


import { marqueeKeywords } from '../data/researchMap'

export default function Marquee() {
  const row = [...marqueeKeywords, ...marqueeKeywords]
  return (
    <div className="marquee-mask overflow-hidden border-y border-[#9ecfca]/50 bg-white/40 py-4">
      <div className="marquee-track flex w-max items-center gap-10 pr-10">
        {row.map((k, i) => (
          <span key={`${k}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="text-sm font-medium tracking-wide text-[#0a4a58]">{k}</span>
            <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" className="text-[#7fb8b1]">
              <path d="M4 0 L8 4 L4 8 L0 4 Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}

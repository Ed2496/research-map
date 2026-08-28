import { useEffect, useState } from 'react'

const links = [
  { id: 'layers', zh: '八層架構', en: 'LAYERS' },
  { id: 'threads', zh: '研究主線', en: 'THREADS' },
  { id: 'finale', zh: '整合架構', en: 'FRAMEWORK' },
]

export default function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        className="flex items-center gap-1 rounded-full border border-white/60 px-2 py-2 shadow-[0_8px_32px_-8px_rgba(6,53,62,0.25)]"
        style={{
          background: 'linear-gradient(180deg, rgba(255,255,255,0.92), rgba(240,250,248,0.85))',
          backdropFilter: 'blur(9px)',
          WebkitBackdropFilter: 'blur(9px)',
        }}
      >
        <a
          href="#top"
          className="mr-1 flex items-baseline gap-2 rounded-full px-3 py-1.5 hover:bg-[#d5efef]/70 transition-colors"
        >
          <span className="whitespace-nowrap font-display text-[15px] font-bold text-[#06353e]">研究地圖</span>
          <span className="hidden sm:inline text-[10px] font-semibold tracking-[0.18em] text-[#005d71]">
            RESEARCH MAP
          </span>
        </a>
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-3.5 sm:text-[13px] ${
              active === l.id
                ? 'bg-[#005d71] text-[#eefaf8]'
                : 'text-[#0a4a58] hover:bg-[#d5efef]/70'
            }`}
          >
            {l.zh}
          </a>
        ))}
      </nav>
    </header>
  )
}

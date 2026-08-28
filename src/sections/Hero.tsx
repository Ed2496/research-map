import Reveal from '../components/Reveal'
import { heroPills } from '../data/researchMap'

export default function Hero() {
  return (
    <section id="top" className="snap-section relative overflow-hidden !justify-center">
      {/* 層疊材質：淺綠松徑向光暈 + 點陣 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60vw 42vw at 82% -6%, rgba(191,230,226,0.9), transparent 62%), radial-gradient(48vw 36vw at 6% 12%, rgba(213,239,239,0.85), transparent 60%), radial-gradient(30vw 30vw at 55% 105%, rgba(0,93,113,0.10), transparent 65%)',
        }}
      />
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(75%_60%_at_50%_35%,black,transparent)]" />

      {/* 右側裝飾：同心圓 + 層級節點 */}
      <Reveal delay={500} className="pointer-events-none absolute right-[-6rem] top-1/2 hidden -translate-y-1/2 lg:block">
        <svg width="520" height="520" viewBox="0 0 520 520" fill="none" aria-hidden="true">
          <circle cx="260" cy="260" r="248" stroke="#005d71" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="2 8" />
          <circle cx="260" cy="260" r="188" stroke="#005d71" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle cx="260" cy="260" r="128" stroke="#005d71" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="2 8" />
          <circle cx="260" cy="260" r="70" stroke="#005d71" strokeOpacity="0.4" strokeWidth="1.2" />
          {[
            [508, 260], [260, 12], [12, 260], [260, 508],
            [448, 260], [260, 72], [72, 260], [260, 448],
            [388, 260], [260, 132], [132, 260], [260, 388],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={i % 4 === 0 ? 5 : 3}
              fill={i % 4 === 0 ? '#005d71' : '#7fb8b1'}
              fillOpacity={i % 4 === 0 ? 0.9 : 0.7}
            />
          ))}
          <circle cx="260" cy="260" r="9" fill="#005d71" />
        </svg>
      </Reveal>

      <div className="relative mx-auto w-full max-w-[1200px] px-6">
        <Reveal>
          <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.28em] text-[#005d71]">
            <span className="inline-block h-px w-10 bg-[#005d71]/60" />
            RESEARCH MAP · 研究框架
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="font-display mt-6 max-w-[16ch] text-[clamp(2.2rem,5.6vw,4.4rem)] font-black leading-[1.14] text-[#06353e]">
            從<span className="hl">資料</span>到
            <span className="hl">問責</span>
            <br />
            一張看懂系統的研究地圖
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-2.5">
            {heroPills.map((p, i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && (
                  <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true" className="text-[#7fb8b1]">
                    <path d="M1 7 H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M11 2.5 L16.5 7 L11 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                <span className="pill px-4 py-2 text-sm md:text-base">{p}</span>
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={360}>
          <p className="mt-7 max-w-[46rem] text-[15px] leading-[1.85] text-[#3d5a5e] md:text-base">
            這份研究地圖將一週討論過的主題，整合為一個可持續擴充的分析框架，而非零散議題。
            無論是數位部預算、AI 融資、資料資產化，還是企業治理，
            都可以放回同一套「資料—權力—問責」的結構中檢視。
          </p>
        </Reveal>

        <Reveal delay={480}>
          <div className="mt-9 flex flex-wrap gap-x-12 gap-y-5">
            {[
              ['08', '層級 Layers'],
              ['03', '研究主線 Threads'],
              ['01', '整合框架 Framework'],
            ].map(([num, label]) => (
              <div key={label} className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold text-[#005d71] md:text-4xl">{num}</span>
                <span className="text-[13px] font-medium tracking-wide text-[#3d5a5e]">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

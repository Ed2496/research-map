import FlowDiagram from '../components/FlowDiagram'
import Reveal from '../components/Reveal'
import { layers } from '../data/researchMap'

const zhNums = ['一', '二', '三', '四', '五', '六', '七', '八']

function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string
  title: string
  desc: string
}) {
  return (
    <Reveal>
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.28em] text-[#005d71]">
          <span className="inline-block h-px w-10 bg-[#005d71]/60" />
          {eyebrow}
        </p>
        <h2 className="font-display mt-4 text-[clamp(1.7rem,3.4vw,2.5rem)] font-bold leading-[1.25] text-[#06353e]">
          {title}
        </h2>
        <p className="mt-3 max-w-[42rem] text-sm leading-[1.85] text-[#3d5a5e]">{desc}</p>
      </div>
    </Reveal>
  )
}

export { SectionHeading }

export default function Layers() {
  return (
    <div id="layers" className="relative">
      {layers.map((layer, li) => (
        <section
          key={layer.index}
          className={`snap-section ${li % 2 === 1 ? 'bg-white/45' : ''}`}
        >
          <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
            {/* 左欄：層級標題 */}
            <Reveal>
              <div>
                <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#005d71]">
                  <span className="inline-block h-px w-8 bg-[#005d71]/60" />
                  八層架構 LAYERS · {layer.index} / 08
                </p>
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="font-display text-[clamp(3rem,5.5vw,4.6rem)] font-black leading-none text-[#005d71]/25">
                    {layer.index}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                    {layer.enName.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-display mt-2 text-[1.7rem] font-bold text-[#06353e] md:text-4xl">
                  第{zhNums[li]}層：{layer.zhName}
                </h3>
                <p className="mt-5 border-l-2 border-[#005d71]/40 pl-4 text-lg font-medium leading-[1.75] text-[#0a4a58] md:text-xl">
                  {layer.question}
                </p>
              </div>
            </Reveal>

            {/* 右欄：白卡內容 */}
            <Reveal delay={140}>
              <div className="card-soft grid items-center gap-7 p-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10 md:p-9">
                <div className="flex justify-start md:justify-center">
                  <FlowDiagram steps={layer.flow} solidFirst size="sm" />
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                      討論主題 TOPICS
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {layer.topics.map((t) => (
                        <span key={t} className="pill px-3 py-1.5 text-[13px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                      驗證問題 CHECKS
                    </p>
                    <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {layer.checks.map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#3d5a5e]">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[#005d71]"
                          >
                            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4" />
                            <path
                              d="M5 8.2 L7.2 10.2 L11 6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}
    </div>
  )
}

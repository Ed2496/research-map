import FlowDiagram from '../components/FlowDiagram'
import Reveal from '../components/Reveal'
import { layers } from '../data/researchMap'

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
      <div className="mx-auto max-w-[1200px] px-6">
        <p className="flex items-center gap-3 text-[12px] font-semibold tracking-[0.28em] text-[#005d71]">
          <span className="inline-block h-px w-10 bg-[#005d71]/60" />
          {eyebrow}
        </p>
        <h2 className="font-display mt-5 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.25] text-[#06353e]">
          {title}
        </h2>
        <p className="mt-4 max-w-[40rem] text-[15px] leading-[1.9] text-[#3d5a5e]">{desc}</p>
      </div>
    </Reveal>
  )
}

export { SectionHeading }

export default function Layers() {
  return (
    <section id="layers" className="relative scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="EIGHT LAYERS · 八層架構"
        title="從現實世界到問責機制的八個層級"
        desc="每一層都回答一個核心問題，附上一條因果流程、一組討論主題，以及一份用來檢驗論述的驗證清單。"
      />

      <div className="mx-auto mt-16 flex max-w-[1200px] flex-col gap-20 px-6 md:gap-28">
        {layers.map((layer, li) => (
          <div
            key={layer.index}
            className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14"
          >
            {/* 左欄：sticky 層級標題 */}
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-[clamp(3rem,6vw,4.5rem)] font-black leading-none text-[#005d71]/25">
                    {layer.index}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                    {layer.enName.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-3xl font-bold text-[#06353e] md:text-4xl">
                  第{['一','二','三','四','五','六','七','八'][li]}層：{layer.zhName}
                </h3>
                <p className="mt-5 border-l-2 border-[#005d71]/40 pl-4 text-lg font-medium leading-[1.8] text-[#0a4a58]">
                  {layer.question}
                </p>
              </div>
            </Reveal>

            {/* 右欄：白卡內容 */}
            <Reveal delay={140}>
              <div className="card-soft grid gap-10 p-7 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 md:p-10">
                <div className="flex justify-start md:justify-center">
                  <FlowDiagram steps={layer.flow} solidFirst size="sm" />
                </div>
                <div className="space-y-8">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                      討論主題 TOPICS
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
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
                    <ul className="mt-4 space-y-2.5">
                      {layer.checks.map((c) => (
                        <li key={c} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#3d5a5e]">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="mt-1 shrink-0 text-[#005d71]"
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
        ))}
      </div>
    </section>
  )
}

import FlowDiagram from '../components/FlowDiagram'
import Reveal from '../components/Reveal'
import { threads } from '../data/researchMap'
import { SectionHeading } from './Layers'

export default function Threads() {
  return (
    <section id="threads" className="relative scroll-mt-28 border-y border-[#9ecfca]/50 bg-white/45 py-24 md:py-32">
      <SectionHeading
        eyebrow="THREE THREADS · 橫向研究主線"
        title="三條貫穿八層的研究主線"
        desc="八個層級是縱向結構，三條主線則橫向貫穿——把公司、政府與品質議題，分別收束成可持續追蹤的研究計畫。"
      />

      <div className="mx-auto mt-16 grid max-w-[1200px] gap-8 px-6 lg:grid-cols-3">
        {threads.map((t, i) => (
          <Reveal key={t.letter} delay={i * 140}>
            <article className="card-soft flex h-full flex-col p-8 md:p-9">
              <div className="flex items-center gap-4">
                <span className="pill pill-solid h-11 w-11 justify-center px-0 font-display text-lg font-bold">
                  {t.letter}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#06353e]">{t.zhName}</h3>
                  <p className="mt-0.5 text-[11px] font-semibold tracking-[0.2em] text-[#005d71]">
                    {t.enName.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex-1 rounded-3xl bg-[#eef7f5] px-4 py-6">
                <FlowDiagram steps={t.flow} size="sm" />
              </div>

              <div className="mt-8">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                  研究標的 TARGETS
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {t.targets.map((x) => (
                    <span key={x} className="pill px-3 py-1.5 text-[13px]">
                      {x}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

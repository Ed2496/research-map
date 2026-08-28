import FlowDiagram from '../components/FlowDiagram'
import Reveal from '../components/Reveal'
import { finalFlow } from '../data/researchMap'
import { SectionHeading } from './Layers'

export default function Finale() {
  return (
    <section id="finale" className="relative scroll-mt-28 overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50vw 38vw at 50% 0%, rgba(191,230,226,0.75), transparent 62%)',
        }}
      />

      <div className="relative">
        <SectionHeading
          eyebrow="INTEGRATION · 最終整合架構"
          title="把單一事件放回系統結構"
          desc="從現實世界被數位化開始，一路走到責任歸屬——九個節點構成完整的分析鏈條。"
        />

        <div className="mx-auto mt-16 grid max-w-[1100px] items-start gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal className="flex justify-center lg:sticky lg:top-28">
            <div className="card-soft px-10 py-10 md:px-14">
              <FlowDiagram steps={finalFlow} solidFirst size="md" />
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="space-y-8">
              <p className="text-lg leading-[2.1] text-[#123f47] md:text-xl">
                這張研究地圖的價值在於：無論是<span className="hl">數位部預算</span>、
                <span className="hl">NASA 與 SpaceX</span>、<span className="hl">AI 融資</span>、
                <span className="hl">資料資產化</span>、<span className="hl">AI 安全事件</span>，
                還是<span className="hl">企業管理與 PIP 制度</span>，
                都可以放回同一套「資料—權力—問責」框架下分析。
              </p>
              <p className="text-base leading-[2] text-[#3d5a5e]">
                這樣做可以避免只看單一事件，而忽略它所在的系統結構——
                每一筆預算、每一次融資、每一起安全事件，背後都有對應的層級與驗證問題。
              </p>
              <div className="card-soft p-7 md:p-8">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#005d71]">
                  下一步 NEXT STEP
                </p>
                <p className="mt-4 text-[15px] leading-[2] text-[#123f47]">
                  把這份 Research Map 擴展成「研究路線圖（Roadmap）」：標出未來
                  <span className="hl">3 個月、6 個月、1 年</span>
                  的研究題目、資料來源、驗證方法與預期成果。
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

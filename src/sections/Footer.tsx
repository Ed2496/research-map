export default function Footer() {
  return (
    <footer className="bg-[#06353e] py-12 text-[#bfe6e2]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-bold text-[#eefaf8]">研究地圖</p>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.28em] text-[#7fb8b1]">
            RESEARCH MAP
          </p>
        </div>
        <p className="max-w-md text-[13px] leading-relaxed text-[#7fb8b1]">
          資料 → AI → 資本 → 權力 → 治理 → 問責。
          一套可持續擴充的系統性分析框架。
        </p>
      </div>
    </footer>
  )
}

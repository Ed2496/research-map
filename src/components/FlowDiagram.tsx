interface FlowDiagramProps {
  steps: string[]
  /** 首個節點使用實心深青碧 */
  solidFirst?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizeClass = {
  sm: 'px-3 py-1.5 text-[13px]',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base md:text-lg',
}

function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size + 6}
      viewBox="0 0 18 24"
      fill="none"
      aria-hidden="true"
      className="text-[#7fb8b1]"
    >
      <path d="M9 1 V17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M3.5 13.5 L9 20 L14.5 13.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** 垂直流程圖：膠囊節點 + SVG 箭頭 */
export default function FlowDiagram({ steps, solidFirst = false, size = 'md' }: FlowDiagramProps) {
  return (
    <div className="flex flex-col items-center">
      {steps.map((step, i) => (
        <div key={`${step}-${i}`} className="flex flex-col items-center">
          {i > 0 && <Arrow size={size === 'lg' ? 22 : 16} />}
          <span
            className={`pill ${sizeClass[size]} ${
              solidFirst && i === 0 ? 'pill-solid' : ''
            } ${i === steps.length - 1 ? 'border-[#005d71] text-[#005d71] font-semibold' : ''}`}
          >
            {step}
          </span>
        </div>
      ))}
    </div>
  )
}

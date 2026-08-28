export interface Layer {
  index: string
  zhName: string
  enName: string
  question: string
  flow: string[]
  topics: string[]
  checks: string[]
}

export const layers: Layer[] = [
  {
    index: '01',
    zhName: '基礎層',
    enName: 'Reality Layer',
    question: '現實世界如何被數位化？',
    flow: ['人類活動', '感測器', '資料收集', '數位紀錄'],
    topics: [
      '人類數據是否被平台資產化',
      'AI 訓練資料來源',
      '數據中心',
      '算力中心',
      '無人機編隊',
      'IoT 感測器',
      '瓦斯爐安全監控',
    ],
    checks: ['資料來源是什麼？', '誰擁有資料？', '誰能使用資料？', '資料品質如何？'],
  },
  {
    index: '02',
    zhName: '模型層',
    enName: 'AI Layer',
    question: '資料如何轉換成模型能力？',
    flow: ['資料', '標註', '訓練', '模型', '推理'],
    topics: ['OpenAI', 'Anthropic', 'Gemini', 'DeepSeek', 'Claude Code', '蒸餾爭議', '模型版權'],
    checks: ['模型能力來源？', '訓練資料來源？', '推理成本？', '幻覺率？', '安全性？'],
  },
  {
    index: '03',
    zhName: '算力層',
    enName: 'Compute Layer',
    question: '模型能力由什麼支撐？',
    flow: ['電力', 'GPU', '資料中心', '算力', '模型'],
    topics: ['NVIDIA', 'GPU 供應鏈', '台積電', '超大規模資料中心', '美國算力建設', '中國算力中心'],
    checks: ['GPU 數量？', '投資規模？', '能耗？', '算力成長率？'],
  },
  {
    index: '04',
    zhName: '資本層',
    enName: 'Capital Layer',
    question: '誰在投資 AI？',
    flow: ['資金', '算力', '模型', '市場', '更多資金'],
    topics: ['OpenAI 融資', 'Anthropic 融資', 'xAI 融資', 'DeepSeek', '微軟', 'Google', 'Amazon'],
    checks: ['投資金額？', '股權結構？', '營收成長？', '現金流？'],
  },
  {
    index: '05',
    zhName: '霸權層',
    enName: 'Power Layer',
    question: 'AI 是否成為新霸權工具？',
    flow: ['美元', '石油', '網路', 'AI'],
    topics: ['達里歐長週期理論', '美國科技霸權', 'AI 殖民', 'AI 基礎設施控制'],
    checks: ['誰掌握算力？', '誰掌握資料？', '誰掌握標準？', '誰掌握資本？'],
  },
  {
    index: '06',
    zhName: '政府治理層',
    enName: 'Governance Layer',
    question: '政府如何管理數位世界？',
    flow: ['預算', '計畫', '執行', '審計', '改善'],
    topics: ['數位發展部預算', '開放資料', '數位治理', '電子化政府'],
    checks: ['預算執行率？', 'KPI 達成率？', '資料公開程度？', '問責機制？'],
  },
  {
    index: '07',
    zhName: '品質層',
    enName: 'Quality Layer',
    question: '如何驗證系統有效？',
    flow: ['需求', '設計', '驗證', '量測', '改善'],
    topics: ['Six Sigma', 'RCA', 'CAPA', 'Validation', 'AI 測試', 'AI 安全事件'],
    checks: ['是否可重現？', '是否可量測？', '是否可追溯？', '是否持續改善？'],
  },
  {
    index: '08',
    zhName: '問責層',
    enName: 'Accountability Layer',
    question: '出了問題誰負責？',
    flow: ['資料', '決策', '執行', '結果', '責任'],
    topics: ['政府預算監督', 'AI 決策責任', '企業治理', 'PIP 制度', '審計制度'],
    checks: ['誰做決策？', '誰執行？', '誰監督？', '誰承擔後果？'],
  },
]

export interface Thread {
  letter: string
  zhName: string
  enName: string
  flow: string[]
  targets: string[]
}

export const threads: Thread[] = [
  {
    letter: 'A',
    zhName: 'AI 資本霸權研究',
    enName: 'Capital & Power',
    flow: ['資料', '算力', '模型', '資本', '市場', '霸權'],
    targets: ['NVIDIA', 'OpenAI', 'Anthropic', 'Google', 'Amazon', 'Microsoft', 'DeepSeek'],
  },
  {
    letter: 'B',
    zhName: '政府數位治理研究',
    enName: 'Digital Governance',
    flow: ['預算', '執行', '決算', '審計', '改善'],
    targets: ['數位發展部', '主計總處', '審計部', '開放資料平台'],
  },
  {
    letter: 'C',
    zhName: 'AI 品質治理研究',
    enName: 'Quality & Safety',
    flow: ['需求', '資料', '模型', '驗證', '風險', '改善'],
    targets: ['Claude 安全事件', 'OpenAI 治理', 'AI 法規', 'AI 驗證框架'],
  },
]

export const finalFlow: string[] = [
  '現實世界',
  '資料 Data',
  '模型 AI',
  '算力 Compute',
  '資本 Capital',
  '權力 Power',
  '治理 Governance',
  '品質 Quality',
  '問責 Accountability',
]

export const heroPills: string[] = ['資料', 'AI', '資本', '權力', '治理', '問責']

export const marqueeKeywords: string[] = [
  'NVIDIA',
  '台積電',
  'OpenAI',
  'Anthropic',
  'DeepSeek',
  '數位發展部',
  '開放資料',
  'Six Sigma',
  'GPU 供應鏈',
  '算力中心',
  '資料資產化',
  'AI 安全事件',
  '達里歐長週期',
  'PIP 制度',
  '審計制度',
  '幻覺率',
  '蒸餾爭議',
  'IoT 感測器',
]

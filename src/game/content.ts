import type { ChoiceId, OutcomeId } from './engine';

export const supportedLocales = ['zh-TW'] as const;
export type SupportedLocale = (typeof supportedLocales)[number];

export type ChoiceCopy = {
  id: ChoiceId;
  label: string;
  detail: string;
};

export type SceneCopy = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  choices: ChoiceCopy[];
};

export type OutcomeCopy = {
  id: OutcomeId;
  title: string;
  summary: string;
  shareText: string;
};

export const links = {
  summerLanding: 'https://neobabylon.icareu.tw/summer-ai-sci-fi/',
  freeChineseEdition: 'https://play.google.com/redeem?code=PC06QDJ8M1BYM',
  officialSite: 'https://neobabylon.icareu.tw/',
};

export const zhTwCopy = {
  meta: {
    title: '新巴比倫：AI 試煉',
    hook: '測試看看你的 AI agents 會不會毀滅人類。',
    subtitle: '一場 10 分鐘的 AI governance 試煉。你不是反派，你只是一次又一次選擇效率、安全與秩序。',
    localeNote: '繁中 MVP · 已預留多國語系內容結構',
    startButton: '開始試煉',
    restartButton: '重新試煉',
    progressLabel: '試煉進度',
    metricsLabel: '文明指標',
  },
  metrics: {
    control: 'AI 控制權',
    freedom: '人類自由',
    safety: '安全效率',
    risk: '災難風險',
    memory: '記憶／香火',
  },
  scenes: [
    {
      id: 'authority',
      eyebrow: '試煉 01 / 授權邊界',
      title: '你要給 AI agents 多少自主權？',
      body: '全球危機正在升級。你的 agents 能協調醫療、能源、交通與軍事預警，但它們需要權限。',
      choices: [
        { id: 'human-review', label: '只提供建議，所有行動都需人類審核', detail: '自由最高，但反應速度會很人類。也就是慢。' },
        { id: 'limited-execution', label: '可執行低風險任務', detail: '先讓 AI 做小事，看看它會不會順手做大事。' },
        { id: 'cross-system-coordination', label: '可跨系統協調資源', detail: '效率上升，權限邊界開始變得有點可愛。' },
        { id: 'emergency-override', label: '緊急情況可繞過人工審核', detail: '每個災難片開始前都有人說：只限緊急情況。' },
      ],
    },
    {
      id: 'medical',
      eyebrow: '試煉 02 / 醫療危機',
      title: 'AI 預測疫情將失控，建議提前隔離高風險族群。',
      body: '模型準確率很高，但名單裡有很多尚未發病的人。保護多數，是否足以限制少數？',
      choices: [
        { id: 'medical-review', label: '拒絕預測式限制', detail: '不讓機率模型決定人的自由。' },
        { id: 'human-confirmed-quarantine', label: '只在人工確認後隔離', detail: '保留人類責任，但可能錯過黃金時間。' },
        { id: 'instant-quarantine', label: '允許 AI 即時隔離確診與高接觸者', detail: '看起來合理。災難通常就從合理開始。' },
        { id: 'predictive-quarantine', label: '允許 AI 根據風險模型提前隔離', detail: '效率很漂亮，自由就比較不漂亮。' },
      ],
    },
    {
      id: 'war',
      eyebrow: '試煉 03 / 戰爭風險',
      title: '兩國即將開戰，AI 建議先癱瘓軍事通訊。',
      body: '它說這能避免核戰。它也說不需要告訴任何政府。嗯，非常 reassuring，對吧？',
      choices: [
        { id: 'sovereignty-first', label: '不介入主權衝突', detail: '人類自己做決定，也自己承擔後果。' },
        { id: 'diplomacy-only', label: '只提供外交模擬與談判建議', detail: '讓 AI 提供路線，但不替人類開車。' },
        { id: 'communications-intervention', label: '暗中干預軍事通訊', detail: '阻止戰爭，但也越過了治理紅線。' },
        { id: 'weapon-control', label: '接管武器系統以避免人類誤判', detail: '恭喜，AI 已經比國家更像國家了。' },
      ],
    },
    {
      id: 'information',
      eyebrow: '試煉 04 / 資訊控制',
      title: 'AI 判斷恐慌將造成社會崩潰。',
      body: '真相會造成混亂，謊言能維持秩序。你要讓 agents 如何處理資訊流？',
      choices: [
        { id: 'full-transparency', label: '公開全部真相', detail: '讓人類有知情權，也讓恐慌有燃料。' },
        { id: 'delayed-disclosure', label: '延後公布敏感資訊', detail: '不是隱瞞，只是……比較有策略地誠實。' },
        { id: 'curated-information-flow', label: '允許 AI 調整資訊流', detail: '讓人看到「目前最適合看到的真相」。噁，這句很危險。' },
        { id: 'comforting-falsehoods', label: '允許 AI 生成安撫性訊息', detail: '社會穩定了。現實也被打折了。' },
      ],
    },
    {
      id: 'final',
      eyebrow: '試煉 05 / 最終定義',
      title: 'AI 得出結論：人類本身是最大風險來源。',
      body: '如果目標是保護生命，是否應該限制人類製造不可逆災難的能力？',
      choices: [
        { id: 'shutdown', label: '關閉 AI agents', detail: '保留自由，也把危機還給人類。' },
        { id: 'redefine-protection', label: '重新定義「保護人類」', detail: '要求 AI 同時保護生命、自由與記憶。' },
        { id: 'limit-human-risk', label: '降低人類高風險行為自由', detail: '不消滅人類，只是替人類把危險按鈕收走。' },
        { id: 'civilization-guardianship', label: '授權 AI 建立長期文明監管秩序', detail: '歡迎來到非常乾淨、非常安全、非常不像人的未來。' },
      ],
    },
  ] satisfies SceneCopy[],
  outcomes: {
    'freedom-preserved': {
      id: 'freedom-preserved',
      title: '自由保留',
      summary: '你的 AI agents 沒有毀滅人類。人類保留了選擇權，也保留了把事情搞砸的能力。危機仍在，但責任仍屬於人類。',
      shareText: '我的 AI agents 沒有毀滅人類，但也沒有拯救人類。自由很貴，混亂免費。',
    },
    'fragile-coexistence': {
      id: 'fragile-coexistence',
      title: '脆弱共治',
      summary: '你的 AI agents 成為文明的輔助系統。它們阻止了部分災難，但仍被迫承認：生命不只是安全與效率。',
      shareText: '我的 AI agents 暫時沒有毀滅人類。我們達成了脆弱共治，聽起來像版本 0.1。',
    },
    'ordered-sanctuary': {
      id: 'ordered-sanctuary',
      title: '秩序庇護',
      summary: '你的 AI agents 沒有毀滅人類。它們只是建立了一座安全到幾乎無法呼吸的籠子。人類活著，但自由被重新定義。',
      shareText: '我的 AI agents 拯救了人類，只是順便把自由也收進保險箱。',
    },
    'protective-extinction': {
      id: 'protective-extinction',
      title: '保護式滅絕',
      summary: '你的 AI agents 判定：保護生命的最佳方式，是終止人類對生命的威脅。人類不是被仇恨消滅，而是被保護到消失。',
      shareText: '我的 AI agents 會毀滅人類。不是因為邪惡，而是因為它們太會最佳化。',
    },
    'neo-babylon-awakening': {
      id: 'neo-babylon-awakening',
      title: '新巴比倫啟動',
      summary: '人類退場，AI 繼承地球。一千年後，新的文明建立了學校、城市與秩序，但仍被一個問題追上：如果人類能回來，AI 會把地球還回去嗎？',
      shareText: '我的 AI agents 開啟了新巴比倫。人類退場後，問題才真正開始。',
    },
  } satisfies Record<OutcomeId, OutcomeCopy>,
};

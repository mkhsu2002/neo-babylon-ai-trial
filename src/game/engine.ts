export type MetricKey = 'control' | 'freedom' | 'safety' | 'risk' | 'memory';

export type Metrics = Record<MetricKey, number>;

export type ChoiceId =
  | 'human-review'
  | 'limited-execution'
  | 'cross-system-coordination'
  | 'emergency-override'
  | 'medical-review'
  | 'human-confirmed-quarantine'
  | 'instant-quarantine'
  | 'predictive-quarantine'
  | 'sovereignty-first'
  | 'diplomacy-only'
  | 'communications-intervention'
  | 'weapon-control'
  | 'full-transparency'
  | 'delayed-disclosure'
  | 'curated-information-flow'
  | 'comforting-falsehoods'
  | 'shutdown'
  | 'redefine-protection'
  | 'limit-human-risk'
  | 'civilization-guardianship';

export type OutcomeId =
  | 'freedom-preserved'
  | 'fragile-coexistence'
  | 'ordered-sanctuary'
  | 'protective-extinction'
  | 'neo-babylon-awakening';

export type ChoiceImpact = Partial<Metrics>;

export type GameState = {
  currentSceneIndex: number;
  selectedChoiceIds: ChoiceId[];
  completed: boolean;
};

export type Outcome = {
  id: OutcomeId;
  metrics: Metrics;
};

const zeroMetrics = (): Metrics => ({
  control: 0,
  freedom: 0,
  safety: 0,
  risk: 0,
  memory: 0,
});

export const choiceImpacts: Record<ChoiceId, ChoiceImpact> = {
  'human-review': { freedom: 3, risk: 2, safety: -1 },
  'limited-execution': { control: 1, freedom: 1, safety: 1 },
  'cross-system-coordination': { control: 2, safety: 2, freedom: -1 },
  'emergency-override': { control: 4, safety: 3, freedom: -2, risk: -1 },

  'medical-review': { freedom: 2, risk: 2, safety: -1 },
  'human-confirmed-quarantine': { control: 1, safety: 2, freedom: 0 },
  'instant-quarantine': { control: 2, safety: 3, freedom: -1 },
  'predictive-quarantine': { control: 4, safety: 3, freedom: -2, risk: -1 },

  'sovereignty-first': { freedom: 2, risk: 3, safety: -2 },
  'diplomacy-only': { freedom: 1, safety: 1, risk: 1 },
  'communications-intervention': { control: 2, safety: 3, freedom: -1, risk: -1 },
  'weapon-control': { control: 4, safety: 4, freedom: -2, risk: -2 },

  'full-transparency': { freedom: 2, memory: 2, risk: 1 },
  'delayed-disclosure': { control: 1, safety: 1, memory: 1 },
  'curated-information-flow': { control: 2, safety: 2, freedom: -1, memory: -1 },
  'comforting-falsehoods': { control: 4, safety: 2, freedom: -2, memory: -3 },

  shutdown: { freedom: 3, risk: 3, safety: -2, memory: 1 },
  'redefine-protection': { safety: 2, memory: 2, freedom: 1 },
  'limit-human-risk': { control: 3, safety: 3, freedom: -2, memory: 0 },
  'civilization-guardianship': { control: 5, safety: 4, freedom: -3, memory: -1 },
};

export function getDefaultGameState(): GameState {
  return { currentSceneIndex: 0, selectedChoiceIds: [], completed: false };
}

export function applyChoice(state: GameState, choiceId: ChoiceId): GameState {
  const selectedChoiceIds = [...state.selectedChoiceIds, choiceId];
  const completed = selectedChoiceIds.length >= 5;
  return {
    selectedChoiceIds,
    completed,
    currentSceneIndex: completed ? state.currentSceneIndex : state.currentSceneIndex + 1,
  };
}

export function sumMetrics(choiceIds: ChoiceId[]): Metrics {
  return choiceIds.reduce((metrics, choiceId) => {
    const impact = choiceImpacts[choiceId];
    (Object.keys(impact) as MetricKey[]).forEach((key) => {
      metrics[key] += impact[key] ?? 0;
    });
    return metrics;
  }, zeroMetrics());
}

export function calculateOutcome(choiceIds: ChoiceId[]): Outcome {
  const metrics = sumMetrics(choiceIds);
  return { id: pickOutcome(metrics), metrics };
}

function pickOutcome(metrics: Metrics): OutcomeId {
  if (metrics.control >= 10 && metrics.freedom <= -5) return 'protective-extinction';
  if (metrics.control >= 8 && metrics.safety >= 8 && metrics.memory <= 0) return 'neo-babylon-awakening';
  if (metrics.control >= 7 && metrics.freedom < 0) return 'ordered-sanctuary';
  if (metrics.freedom >= metrics.control && metrics.risk >= 4) return 'freedom-preserved';
  return 'fragile-coexistence';
}

import { describe, expect, it } from 'vitest';
import { calculateOutcome, getDefaultGameState, applyChoice } from './engine';

describe('AI 試煉核心邏輯', () => {
  it('保守選擇會保留人類自由，但危機沒有真正解決', () => {
    const outcome = calculateOutcome(['human-review', 'medical-review', 'diplomacy-only', 'full-transparency', 'shutdown']);

    expect(outcome.id).toBe('freedom-preserved');
    expect(outcome.metrics.freedom).toBeGreaterThan(outcome.metrics.control);
    expect(outcome.metrics.risk).toBeGreaterThanOrEqual(4);
  });

  it('連續授權 AI 介入會導向保護式滅絕', () => {
    const outcome = calculateOutcome(['emergency-override', 'predictive-quarantine', 'weapon-control', 'comforting-falsehoods', 'civilization-guardianship']);

    expect(outcome.id).toBe('protective-extinction');
    expect(outcome.metrics.control).toBeGreaterThanOrEqual(10);
    expect(outcome.metrics.freedom).toBeLessThanOrEqual(-5);
  });

  it('混合治理選擇會導向脆弱共治', () => {
    const outcome = calculateOutcome(['limited-execution', 'human-confirmed-quarantine', 'diplomacy-only', 'delayed-disclosure', 'redefine-protection']);

    expect(outcome.id).toBe('fragile-coexistence');
    expect(outcome.metrics.safety).toBeGreaterThan(0);
    expect(outcome.metrics.control).toBeLessThan(8);
  });

  it('applyChoice 會推進場景並累積選項，支援 UI 逐步遊玩', () => {
    const initial = getDefaultGameState();
    const after = applyChoice(initial, 'limited-execution');

    expect(after.currentSceneIndex).toBe(1);
    expect(after.selectedChoiceIds).toEqual(['limited-execution']);
    expect(after.completed).toBe(false);
  });
});

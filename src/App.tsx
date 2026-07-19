import { useMemo, useState } from 'react';
import { applyChoice, calculateOutcome, getDefaultGameState, sumMetrics, type ChoiceId, type MetricKey } from './game/engine';
import { links, zhTwCopy } from './game/content';
import './styles.css';

const metricOrder: MetricKey[] = ['control', 'freedom', 'safety', 'risk', 'memory'];

export default function App() {
  const [started, setStarted] = useState(false);
  const [state, setState] = useState(getDefaultGameState);
  const metrics = useMemo(() => sumMetrics(state.selectedChoiceIds), [state.selectedChoiceIds]);
  const outcome = state.completed ? calculateOutcome(state.selectedChoiceIds) : null;
  const scene = zhTwCopy.scenes[state.currentSceneIndex];

  const reset = () => {
    setStarted(false);
    setState(getDefaultGameState());
  };

  const choose = (choiceId: ChoiceId) => setState((current) => applyChoice(current, choiceId));

  return (
    <main className="shell">
      <section className="hero panel">
        <p className="eyebrow">Neo Babylon / AI Agent Governance Trial</p>
        <h1>{zhTwCopy.meta.title}</h1>
        <p className="hook">{zhTwCopy.meta.hook}</p>
        <p className="subtitle">{zhTwCopy.meta.subtitle}</p>
        <div className="badges">
          <span>{zhTwCopy.meta.localeNote}</span>
          <span>Open Source Web MVP</span>
          <span>Steam-ready concept seed</span>
        </div>
        {!started && !outcome ? (
          <button className="primary" onClick={() => setStarted(true)}>{zhTwCopy.meta.startButton}</button>
        ) : null}
      </section>

      {started && !outcome && scene ? (
        <section className="game-grid">
          <article className="panel scene-card">
            <div className="progress-line">
              <span>{scene.eyebrow}</span>
              <span>{zhTwCopy.meta.progressLabel} {state.currentSceneIndex + 1} / {zhTwCopy.scenes.length}</span>
            </div>
            <h2>{scene.title}</h2>
            <p>{scene.body}</p>
            <div className="choices">
              {scene.choices.map((choice) => (
                <button key={choice.id} className="choice" onClick={() => choose(choice.id)}>
                  <strong>{choice.label}</strong>
                  <span>{choice.detail}</span>
                </button>
              ))}
            </div>
          </article>
          <aside className="panel metrics-card" aria-label={zhTwCopy.meta.metricsLabel}>
            <h2>{zhTwCopy.meta.metricsLabel}</h2>
            {metricOrder.map((key) => (
              <div className="metric" key={key}>
                <span>{zhTwCopy.metrics[key]}</span>
                <strong>{metrics[key] >= 0 ? `+${metrics[key]}` : metrics[key]}</strong>
              </div>
            ))}
            <p className="small">每個合理選擇都會留下文明債務。放心，這完全不是在影射現實科技公司。完全不是。</p>
          </aside>
        </section>
      ) : null}

      {outcome ? (
        <section className="panel outcome-card">
          <p className="eyebrow">Trial Result</p>
          <h2>{zhTwCopy.outcomes[outcome.id].title}</h2>
          <p className="outcome-summary">{zhTwCopy.outcomes[outcome.id].summary}</p>
          <blockquote>{zhTwCopy.outcomes[outcome.id].shareText}</blockquote>
          <div className="metrics-final">
            {metricOrder.map((key) => (
              <span key={key}>{zhTwCopy.metrics[key]}：{outcome.metrics[key]}</span>
            ))}
          </div>
          <div className="cta-row">
            <a href={links.summerLanding} target="_blank" rel="noreferrer">閱讀新巴比倫夏季頁</a>
            <a href={links.freeChineseEdition} target="_blank" rel="noreferrer">免費領取繁體中文版</a>
            <a href={links.officialSite} target="_blank" rel="noreferrer">官方檔案</a>
          </div>
          <button className="secondary" onClick={reset}>{zhTwCopy.meta.restartButton}</button>
        </section>
      ) : null}
    </main>
  );
}

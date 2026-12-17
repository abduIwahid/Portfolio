const pipeline = ['Encoding', 'Scaling', 'Outliers', 'New features', 'Selection'];
const results = [
  { label: 'Before · 5 raw numeric columns', value: 60.89, note: 'Random Forest' },
  { label: 'After · 13 engineered features', value: 80.45, note: 'Same Random Forest, same split' },
  { label: 'Logistic Regression · scaled features', value: 83.80, note: 'Bonus check' },
];

export function FeatureEngineeringVisuals() {
  return (
    <section className="fe-visuals" aria-label="Feature engineering results at a glance">
      <p className="eyebrow">Key result</p>
      <div className="fe-score">
        <span>60.89%</span><span className="fe-arrow" aria-hidden="true">→</span><span className="fe-score-after">80.45%</span>
      </div>
      <p className="fe-score-note">Same model, same test split. Only the features changed. That is a jump of <strong>+19.55 points</strong>.</p>
      <div className="fe-stats">
        <div><strong>891</strong><span>passengers</span></div>
        <div><strong>342</strong><span>survived (38.4%)</span></div>
        <div><strong>13</strong><span>engineered features</span></div>
        <div><strong>83.80%</strong><span>Logistic Regression</span></div>
      </div>
      <ol className="fe-pipeline">
        {pipeline.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}
      </ol>
      <div className="fe-bars">
        {results.map((result) => (
          <div className="fe-bar-row" key={result.label}>
            <div className="fe-bar-label"><span>{result.label}</span><strong>{result.value.toFixed(2)}%</strong></div>
            <div className="fe-bar-track"><span style={{ width: `${result.value}%` }} /></div>
            <small>{result.note}</small>
          </div>
        ))}
      </div>
      <div className="fe-survival">
        <div><span>Travelling alone · 537 passengers</span><strong>30.35%</strong><small>survival rate</small></div>
        <div><span>Travelling with family</span><strong>50.56%</strong><small>survival rate</small></div>
      </div>
      <p className="fe-pdf"><a href="/writing/feature-engineering-article.pdf" target="_blank" rel="noreferrer">Read the full GDG article PDF</a></p>
    </section>
  );
}

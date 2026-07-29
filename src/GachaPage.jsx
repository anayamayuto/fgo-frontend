import { useState } from 'react';

const API_BASE = 'http://localhost/api';

const RARITY = {
  pickup: { label: '★5 PU', className: 'pickup' },
  star5: { label: '★5', className: 'star5' },
  other: { label: '★4↓', className: 'other' },
};

function GachaPage() {
  const [totalPulls, setTotalPulls] = useState(0);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const draw = () => {
    setLoading(true);
    fetch(`${API_BASE}/gacha/draw`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pulled: totalPulls }),
    })
      .then((res) => res.json())
      .then((data) => {
        setResults(data.results);
        setTotalPulls((prev) => prev + 10);
        setLoading(false);
      });
  };

  const nextCeiling = 330 - (totalPulls % 330);

  return (
    <div>
      <div className="gacha-stats">
        <span>総ガチャ回数: <b>{totalPulls}</b></span>
        <span>次の天井まで: <b>{nextCeiling}</b> 連</span>
      </div>

      <button className="pull-button" onClick={draw} disabled={loading}>
        {loading ? '召喚中...' : '10連ガチャを引く'}
      </button>

      {results.length > 0 && (
        <div className="results-grid">
          {results.map((r, index) => (
            <div
              key={`${totalPulls}-${index}`}
              className={`result-card ${RARITY[r].className}`}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              {RARITY[r].label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GachaPage;
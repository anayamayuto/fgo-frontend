import { useState } from 'react';

const API_BASE = 'http://localhost/api';

const RARITY = {
  pickup:   { stars: 5, type: 'servant', pickup: true },
  servant5: { stars: 5, type: 'servant' },
  ce5:      { stars: 5, type: 'ce' },
  servant4: { stars: 4, type: 'servant' },
  ce4:      { stars: 4, type: 'ce' },
  servant3: { stars: 3, type: 'servant' },
  ce3:      { stars: 3, type: 'ce' },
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
          {results.map((r, index) => {
            const info = RARITY[r];
            return (
              <div
                key={`${totalPulls}-${index}`}
                className={`card rarity-${info.stars}`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {info.pickup && <span className="pu-badge">PICKUP</span>}
                <div className="card-art">
                  <span className="card-class">
                    {info.type === 'servant' ? 'S' : 'CE'}
                  </span>
                </div>
                <div className="card-footer">
                  <div className="card-stars">{'★'.repeat(info.stars)}</div>
                  <div className="card-type">
                    {info.type === 'servant' ? 'サーヴァント' : '概念礼装'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default GachaPage;
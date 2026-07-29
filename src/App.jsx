import { useState, useEffect } from 'react';
import './App.css';

const API_BASE = 'http://localhost/api';

function App() {
  const [materials, setMaterials] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/materials`)
      .then((res) => res.json())
      .then((data) => setMaterials(data.materials));
  }, []);

  const handleSelect = (id) => {
    setSelectedId(id);
    fetch(`${API_BASE}/materials/${id}/quests`)
      .then((res) => res.json())
      .then((data) => setRanking(data.ranking));
  };

  return (
    <div className="container">
      <h1 className="title">FGO 周回効率ランキング</h1>
      <p className="subtitle">素材を選ぶと、AP効率の良い順にフリクエを表示します</p>

      <p className="section-label">素材を選択</p>
      <div className="material-buttons">
        {materials.map((m) => (
          <button
            key={m.id}
            className={`material-btn ${selectedId === m.id ? 'active' : ''}`}
            onClick={() => handleSelect(m.id)}
          >
            {m.name}
          </button>
        ))}
      </div>

      {ranking.length > 0 && (
        <div className="ranking-card">
          <div className="ranking-header">周回効率ランキング</div>
          {ranking.map((q, index) => (
            <div className="ranking-row" key={index}>
              <div className={`rank-badge ${index === 0 ? 'gold' : ''}`}>
                {index + 1}
              </div>
              <div className="quest-name">{q.name}</div>
              <div>
                <span className="ap-value">{q.ap_per_drop.toFixed(1)}</span>
                <span className="ap-unit">AP/個</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
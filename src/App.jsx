import { useState } from 'react';
import './App.css';
import RankingPage from './RankingPage';
import GachaPage from './GachaPage';

function App() {
  const [page, setPage] = useState('ranking');

  return (
    <div className="container">
      <h1 className="title">FGO サポートツール</h1>

      <div className="tabs">
        <button
          className={`tab ${page === 'ranking' ? 'active' : ''}`}
          onClick={() => setPage('ranking')}
        >
          周回効率
        </button>
        <button
          className={`tab ${page === 'gacha' ? 'active' : ''}`}
          onClick={() => setPage('gacha')}
        >
          ガチャ
        </button>
      </div>

      {page === 'ranking' ? <RankingPage /> : <GachaPage />}
    </div>
  );
}

export default App;
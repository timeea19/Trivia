import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total } = location.state || { score: 0, total: 0 };
  const [name, setName] = useState('');
  const [topScores, setTopScores] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('scores')) || [];
    const sorted = saved.sort((a, b) => b.score - a.score).slice(0, 5);
    setTopScores(sorted);
  }, []);

  const saveScore = () => {
    if (!name.trim()) return;
    const newScore = { name, score, total };
    const saved = JSON.parse(localStorage.getItem('scores')) || [];
    saved.push(newScore);
    localStorage.setItem('scores', JSON.stringify(saved));
    const sorted = saved.sort((a, b) => b.score - a.score).slice(0, 5);
    setTopScores(sorted);
    setName('');
  };

  const restartGame = () => {
    navigate('/');
  };

  return (
    <div className="container">
      <h1>Result</h1>
      <p>Score Achieved: <strong>{score} / {total}</strong></p>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <button onClick={saveScore}>Save Score</button>

      <h2>🏆 Top 5 Scores</h2>
      <ul>
        {topScores.length === 0 ? (
          <li>No scores saved yet.</li>
        ) : (
          topScores.map((entry, index) => (
            <li key={index}>
              {index + 1}. {entry.name} – {entry.score}/{entry.total}
            </li>
          ))
        )}
      </ul>

      <button onClick={restartGame}>New Game</button>
      <Link to="/">
        <button>Back to Home Page</button>
      </Link>
    </div>
  );
}

export default Result;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function Home() {
  const [difficulty, setDifficulty] = useState('easy');
  const navigate = useNavigate();

  const startGame = () => {
    navigate(`/quiz?difficulty=${difficulty}`);
  };

  return (
    <div className="container">
      <h1>Trivia Battle</h1>
      <label>
       Difficulty Level:
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </label>
      <button onClick={startGame}>Start Game</button>
    </div>
  );
}

export default Home;

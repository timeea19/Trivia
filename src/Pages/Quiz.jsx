import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../App.css';

function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(10);
  const navigate = useNavigate();
  const location = useLocation();
  const difficulty = new URLSearchParams(location.search).get('difficulty') || 'easy';

  useEffect(() => {
    fetch(`https://opentdb.com/api.php?amount=5&category=18&type=multiple&difficulty=${difficulty}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.results || data.results.length === 0) {
          console.error("Nincs elérhető kérdés az API válaszban.");
          setLoading(false);
          return;
        }
        const formatted = data.results.map((q) => {
          const options = [...q.incorrect_answers];
          const correctIndex = Math.floor(Math.random() * 4);
          options.splice(correctIndex, 0, q.correct_answer);
          return {
            question: q.question,
            options,
            answer: correctIndex,
          };
        });
        setQuestions(formatted);
        setLoading(false);
      });
  }, [difficulty]);

  useEffect(() => {
    if (timeLeft === 0) {
      nextQuestion();
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  const handleAnswer = (index) => {
    setSelected(index);
    if (index === questions[current].answer) {
      setScore(score + 1);
    }
    setTimeout(() => nextQuestion(), 1000);
  };

  const nextQuestion = () => {
    setSelected(null);
    setTimeLeft(10);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      navigate('/result', { state: { score, total: questions.length } });
    }
  };

  if (loading || !questions[current] || !questions[current].options) {
    return <div className="container"><p>Loading questions...</p></div>;
  }

  return (
    <div className="container">
      <h2 dangerouslySetInnerHTML={{ __html: questions[current].question }} />
      <p>⏱️ Time Remaining: {timeLeft} seconds</p>
      {questions[current].options.map((option, index) => {
        let style = {};
        if (selected !== null) {
          if (index === questions[current].answer) style.backgroundColor = 'green';
          else if (index === selected) style.backgroundColor = 'red';
        }
        return (
          <button
            key={index}
            className="quiz-button"
            onClick={() => handleAnswer(index)}
            disabled={selected !== null}
            style={style}
            dangerouslySetInnerHTML={{ __html: option }}
          />
        );
      })}
    </div>
  );
}

export default Quiz;
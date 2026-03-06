import { useState } from "react";
import { questionBank } from "./data";
import "./index.css";

function App() {
  const [category, setCategory] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");

  const shuffleArray = (array) => {
    return array.sort(() => Math.random() - 0.5);
  };

  const startQuiz = (selectedCategory) => {
    const shuffled = shuffleArray([...questionBank[selectedCategory]]);
    setCategory(selectedCategory);
    setQuestions(shuffled);
  };

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }
    setSelectedOption("");
    setCurrentQuestion((prev) => prev + 1);
  };

  const restartQuiz = () => {
    setCategory(null);
    setQuestions([]);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption("");
  };

  if (!category) {
    return (
      <div className="quiz-container">
        <h2>Select Category</h2>
        {Object.keys(questionBank).map((cat) => (
          <button key={cat} onClick={() => startQuiz(cat)}>
            {cat}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="quiz-container">
      {currentQuestion < questions.length ? (
        <>
          <h3>{category} Quiz</h3>
          <p>{questions[currentQuestion].question}</p>

          {questions[currentQuestion].options.map((option, index) => (
            <div key={index} className="option">
              <input
                type="radio"
                name="option"
                value={option}
                checked={selectedOption === option}
                onChange={(e) => setSelectedOption(e.target.value)}
              />
              <label style={{ marginLeft: "8px" }}>{option}</label>
            </div>
          ))}

          <button onClick={handleNext} disabled={!selectedOption}>
            Next
          </button>
        </>
      ) : (
        <>
          <h2>{category} Quiz Completed</h2>
          <p>
            Your Score: {score} / {questions.length}
          </p>
          <button onClick={restartQuiz}>Back to Categories</button>
        </>
      )}
    </div>
  );
}

export default App;
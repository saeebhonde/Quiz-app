import { useState } from "react";

const questions = [
  {
    question: "What is React?",
    options: ["Library", "Language", "Database", "Browser"],
    answer: "Library",
  },
  {
    question: "Who developed React?",
    options: ["Google", "Facebook", "Amazon", "Microsoft"],
    answer: "Facebook",
  },
  {
    question: "What is useState?",
    options: ["Hook", "Component", "API", "Function"],
    answer: "Hook",
  },
  {
    question: "React is based on?",
    options: ["MVC", "Virtual DOM", "Real DOM", "SQL"],
    answer: "Virtual DOM",
  },
  {
    question: "JSX stands for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "Java Super X",
    ],
    answer: "JavaScript XML",
  },
  {
    question: "React is mainly used for?",
    options: ["Backend", "Database", "UI Development", "AI"],
    answer: "UI Development",
  },
  {
    question: "Which company maintains React?",
    options: ["Google", "Facebook", "Amazon", "Apple"],
    answer: "Facebook",
  },
  {
    question: "What is a component?",
    options: ["Database", "Reusable UI part", "Server", "API"],
    answer: "Reusable UI part",
  },
  {
    question: "React uses what language?",
    options: ["Java", "C++", "JavaScript", "Python"],
    answer: "JavaScript",
  },
  {
    question: "What hook is used for state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState",
  },
];

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (selected) return;

    setSelected(option);

    if (option === questions[current].answer) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      const next = current + 1;

      if (next < questions.length) {
        setCurrent(next);
        setSelected(null);
      } else {
        setShowResult(true);
      }
    }, 700);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
  };

  const getResultMessage = () => {
    const percent = (score / questions.length) * 100;

    if (percent >= 80) return "Excellent 🔥";
    if (percent >= 50) return "Good 👍";
    return "Try Again 💡";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Quiz App</h1>

        {showResult ? (
          <div>
            <h2>Quiz Completed 🎉</h2>
            <h3>
              {getResultMessage()} — {score} / {questions.length}
            </h3>
            <button style={styles.button} onClick={restart}>
              Restart Quiz
            </button>
          </div>
        ) : (
          <>
            {/* Progress */}
            <div style={styles.progressText}>
              Question {current + 1} / {questions.length}
            </div>

            <div style={styles.progressBar}>
              <div
                style={{
                  ...styles.progressFill,
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            {/* Question */}
            <h2>{questions[current].question}</h2>

            {/* Options */}
            <div style={styles.options}>
              {questions[current].options.map((opt) => {
                const isCorrect = opt === questions[current].answer;
                const isSelected = opt === selected;

                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                   // remove disabled completely
                    style={{
                      ...styles.optionButton,
                      backgroundColor: selected
                        ? isCorrect
                          ? "green"
                          : isSelected
                          ? "red"
                          : "#eee"
                        : "#f5f5f5",
                      color: selected ? "white" : "black",
                    }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f0f2f5",
    fontFamily: "Arial",
  },

  card: {
    width: "400px",
    padding: "20px",
    borderRadius: "12px",
    background: "white",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    color: "#000",
  },

  options: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "15px",
  },

  optionButton: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.2s",
  },

  button: {
    padding: "10px 15px",
    marginTop: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#007bff",
    color: "white",
    cursor: "pointer",
  },

  progressBar: {
    height: "8px",
    background: "#ddd",
    borderRadius: "5px",
    marginBottom: "10px",
  },

  progressFill: {
    height: "8px",
    background: "#007bff",
    borderRadius: "5px",
    transition: "0.3s",
  },

  progressText: {
    marginBottom: "5px",
    fontSize: "14px",
    color: "#555",
  },
};

export default Quiz;
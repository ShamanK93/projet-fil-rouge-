import React, { useState } from "react";
import { quizQuestions } from "../data/quizQuestions";

function Quiz({ lightMode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
    setSelectedAnswer("");

    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer("");
    setScore(0);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <div className="container my-5">
        <h2>Quiz terminé !</h2>
        <p>Votre score : {score}/{quizQuestions.length}</p>

        <div className="mb-3">
          {quizQuestions.map((q, i) => {
            return (
              <div key={q.id} className="mb-2 p-2 border rounded">
                <p><strong>Q{i + 1}:</strong> {q.question}</p>
                <p>Bonne réponse : {q.correctAnswer}</p>
              </div>
            );
          })}
        </div>

        <button className="btn btn-primary me-2" onClick={handleRestart}>
          Recommencer
        </button>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h2>
        Quiz Cinéma - Question {currentIndex + 1}/{quizQuestions.length}
      </h2>
      <p>{currentQuestion.question}</p>

      <div className="d-flex flex-column gap-2">
        {currentQuestion.options.map((opt) => (
          <button
            key={opt}
            className={`btn ${
              selectedAnswer === opt
                ? "btn-success"
                : lightMode
                ? "btn-outline-dark" // <-- texte noir en mode clair
                : "btn-outline-dark" // <-- texte blanc en mode sombre
            }`}
            onClick={() => handleAnswer(opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      <button
        className="btn btn-warning mt-3"
        onClick={handleNext}
        disabled={!selectedAnswer}
      >
        {currentIndex + 1 === quizQuestions.length
          ? "Voir mes résultats"
          : "Question suivante"}
      </button>
    </div>
  );
}

export default Quiz;

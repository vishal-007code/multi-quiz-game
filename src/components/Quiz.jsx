import React, { useState, useEffect, useCallback } from "react";
import StartScreen from "./StartScreen";
import QuestionScreen from "./QuestionScreen";
import EndScreen from "./EndScreen";
import { quizData, levelConfig, questionTimeLimit } from "../data/quizData";

const Quiz = () => {
  const [gameState, setGameState] = useState("start");
  const [currentLevel, setCurrentLevel] = useState("easy");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [levelScore, setLevelScore] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [timeLeft, setTimeLeft] = useState(questionTimeLimit);
  const [highScore, setHighScore] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  useEffect(() => {
    const savedHighScore = localStorage.getItem("quizHighScore");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }

    const savedProgress = localStorage.getItem("quizProgress");
    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress);
        setCurrentLevel(progress.currentLevel || "easy");
        setCurrentQuestionIndex(progress.currentQuestionIndex || 0);
        setScore(progress.score || 0);
        setLevelScore(progress.levelScore || 0);
        setTimeLeft(progress.timeLeft || questionTimeLimit);
        setShuffledQuestions(progress.shuffledQuestions || []);
        setQuestions(progress.questions || []);
      } catch (error) {
        console.error("Error loading saved progress:", error);
      }
    }
  }, []);

  const handleTimeUp = useCallback(() => {
    setIsCorrect(false);
    setGameState("feedback");
  }, []);

  useEffect(() => {
    let timer;
    if (gameState === "playing" && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === "playing") {
      handleTimeUp();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameState, handleTimeUp]);

  useEffect(() => {
    if (currentLevel && quizData[currentLevel]) {
      const levelQuestions = [...quizData[currentLevel]];
      const shuffled = levelQuestions.sort(() => Math.random() - 0.5);
      setQuestions(levelQuestions);
      setShuffledQuestions(shuffled);
    }
  }, [currentLevel]);

  const clearGameProgress = () => {
    localStorage.removeItem("quizProgress");
  };

  const saveGameProgress = useCallback(() => {
    const progress = {
      currentLevel,
      currentQuestionIndex,
      score,
      levelScore,
      timeLeft,
      shuffledQuestions,
      questions,
      gameState: "playing",
    };
    localStorage.setItem("quizProgress", JSON.stringify(progress));
  }, [
    currentLevel,
    currentQuestionIndex,
    score,
    levelScore,
    timeLeft,
    shuffledQuestions,
    questions,
  ]);

  const handleGameComplete = useCallback(() => {
    setGameState("end");

    clearGameProgress();

    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("quizHighScore", score.toString());
    }
  }, [score, highScore]);

  const startQuiz = useCallback(() => {
    clearGameProgress();
    setGameState("playing");
    setCurrentLevel("easy");
    setCurrentQuestionIndex(0);
    setScore(0);
    setLevelScore(0);
    setUserAnswer("");
    setIsCorrect(null);
    setTimeLeft(questionTimeLimit);
  }, []);

  const resumeQuiz = useCallback(() => {
    setGameState("playing");
    setUserAnswer("");
    setIsCorrect(null);
  }, []);

  const handleAnswerSubmit = useCallback(
    (e) => {
      if (e) e.preventDefault();

      if (!userAnswer) return;

      const currentQuestion = shuffledQuestions[currentQuestionIndex];
      let correct = false;

      if (currentQuestion.type === "text-input") {
        correct =
          userAnswer.toLowerCase().trim() ===
          currentQuestion.correctAnswer.toLowerCase().trim();
      } else {
        correct = userAnswer === currentQuestion.correctAnswer;
      }

      setIsCorrect(correct);
      setGameState("feedback");

      if (correct) {
        const points = levelConfig[currentLevel].points;
        setScore((prev) => prev + points);
        setLevelScore((prev) => prev + 1);
      }

      saveGameProgress();
    },
    [
      userAnswer,
      shuffledQuestions,
      currentQuestionIndex,
      currentLevel,
      saveGameProgress,
    ]
  );

  const handleLevelComplete = useCallback(() => {
    const requiredCorrect = levelConfig[currentLevel].requiredCorrect;

    if (levelScore >= requiredCorrect) {
      const levels = ["easy", "medium", "hard"];
      const currentLevelIndex = levels.indexOf(currentLevel);

      if (currentLevelIndex < levels.length - 1) {
        const nextLevel = levels[currentLevelIndex + 1];
        setCurrentLevel(nextLevel);
        setCurrentQuestionIndex(0);
        setLevelScore(0);
        setUserAnswer("");
        setIsCorrect(null);
        setTimeLeft(questionTimeLimit);
        setGameState("playing");
      } else {
        handleGameComplete();
      }
    } else {
      handleGameComplete();
    }
  }, [currentLevel, levelScore, handleGameComplete]);

  const handleNextQuestion = useCallback(() => {
    const nextIndex = currentQuestionIndex + 1;

    if (nextIndex < shuffledQuestions.length) {
      setCurrentQuestionIndex(nextIndex);
      setUserAnswer("");
      setIsCorrect(null);
      setTimeLeft(questionTimeLimit);
      setGameState("playing");
      saveGameProgress();
    } else {
      handleLevelComplete();
    }
  }, [
    currentQuestionIndex,
    shuffledQuestions,
    saveGameProgress,
    handleLevelComplete,
  ]);

  const restartQuiz = useCallback(() => {
    setGameState("start");
    setCurrentLevel("easy");
    setCurrentQuestionIndex(0);
    setScore(0);
    setLevelScore(0);
    setUserAnswer("");
    setIsCorrect(null);
    setTimeLeft(questionTimeLimit);
  }, []);

  const retryLevel = useCallback(() => {
    setCurrentQuestionIndex(0);
    setLevelScore(0);
    setUserAnswer("");
    setIsCorrect(null);
    setTimeLeft(questionTimeLimit);
    setGameState("playing");
  }, []);

  const getProgressPercentage = () => {
    if (shuffledQuestions.length === 0) return 0;
    return ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
  };

  const hasSavedProgress = () => {
    return localStorage.getItem("quizProgress") !== null;
  };

  useEffect(() => {
    if (gameState !== "feedback") return;

    const handleKeyDown = (e) => {
      if (e.key === "Enter") {
        handleNextQuestion();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameState, handleNextQuestion]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {gameState === "start" && (
        <StartScreen
          onStart={startQuiz}
          onResume={resumeQuiz}
          highScore={highScore}
          hasSavedProgress={hasSavedProgress()}
        />
      )}

      {gameState === "playing" && shuffledQuestions.length > 0 && (
        <QuestionScreen
          question={shuffledQuestions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={shuffledQuestions.length}
          level={currentLevel}
          timeLeft={timeLeft}
          userAnswer={userAnswer}
          setUserAnswer={setUserAnswer}
          onSubmit={handleAnswerSubmit}
          progress={getProgressPercentage()}
          score={score}
        />
      )}

      {gameState === "feedback" && (
        <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 max-w-md w-full mx-2 sm:mx-4 text-center">
            <div
              className={`w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-full flex items-center justify-center ${
                isCorrect ? "bg-green-100" : "bg-red-100"
              }`}
            >
              {isCorrect ? (
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </div>

            <h2
              className={`text-lg sm:text-xl font-bold mb-2 sm:mb-3 ${
                isCorrect ? "text-green-600" : "text-red-600"
              }`}
            >
              {isCorrect ? "Correct!" : "Incorrect!"}
            </h2>

            <p className="text-gray-600 mb-3 sm:mb-4 text-xs sm:text-sm">
              {isCorrect
                ? `Great job! You earned ${levelConfig[currentLevel].points} points.`
                : `The correct answer was: ${shuffledQuestions[currentQuestionIndex]?.correctAnswer}`}
            </p>

            <div className="space-y-2">
              <button
                onClick={handleNextQuestion}
                className="w-full bg-purple-600 text-white py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold hover:bg-purple-700 transition-all duration-200 text-sm sm:text-base transform hover:scale-105"
              >
                {currentQuestionIndex + 1 < shuffledQuestions.length
                  ? "Next Question"
                  : "Continue"}
              </button>
            </div>
          </div>
        </div>
      )}

      {gameState === "end" && (
        <EndScreen
          score={score}
          level={currentLevel}
          levelScore={levelScore}
          totalQuestions={shuffledQuestions.length}
          requiredCorrect={levelConfig[currentLevel].requiredCorrect}
          onRestart={restartQuiz}
          onRetry={retryLevel}
          highScore={highScore}
        />
      )}
    </div>
  );
};

export default Quiz;

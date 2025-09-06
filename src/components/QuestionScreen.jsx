import React, { useEffect, useCallback } from "react";

const QuestionScreen = ({
  question,
  questionNumber,
  totalQuestions,
  level,
  timeLeft,
  userAnswer,
  setUserAnswer,
  onSubmit,
  progress,
  score,
}) => {
  const getLevelColor = (level) => {
    switch (level) {
      case "easy":
        return "bg-green-500";
      case "medium":
        return "bg-yellow-500";
      case "hard":
        return "bg-red-500";
      default:
        return "bg-purple-500";
    }
  };

  const getTimeColor = () => {
    if (timeLeft <= 5) return "text-red-600";
    if (timeLeft <= 10) return "text-yellow-600";
    return "text-gray-600";
  };

  const handleOptionSelect = (option) => {
    if (question.type === "multiple-choice") {
      setUserAnswer(option);
    } else if (question.type === "true-false") {
      setUserAnswer(option);
    }
  };

  const handleTextInputChange = (e) => {
    setUserAnswer(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userAnswer) {
      onSubmit(e);
    }
  };

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === "Enter" && userAnswer) {
        e.preventDefault();
        onSubmit();
      }
    },
    [userAnswer, onSubmit]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyPress);
    return () => {
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]); // ✅ dependency is now safe

  const renderQuestionInput = () => {
    switch (question.type) {
      case "multiple-choice":
        return (
          <div className="space-y-2 sm:space-y-3">
            {question.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center justify-between p-3 sm:p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                  userAnswer === option
                    ? "border-green-500 bg-green-50 shadow-md ring-2 ring-green-200"
                    : "border-gray-200 hover:border-green-400 hover:bg-green-50 hover:shadow-lg hover:ring-1 hover:ring-green-200"
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={userAnswer === option}
                  onChange={() => handleOptionSelect(option)}
                  className="sr-only"
                />
                <div className="flex items-center">
                  <div
                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 mr-3 sm:mr-4 flex items-center justify-center transition-all duration-200 ${
                      userAnswer === option
                        ? "border-green-500 bg-green-500 scale-110"
                        : "border-gray-300 group-hover:border-green-400"
                    }`}
                  >
                    {userAnswer === option && (
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="text-sm sm:text-base text-gray-800 font-medium">
                    {option}
                  </span>
                </div>
                {userAnswer === option && (
                  <div className="flex items-center">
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
                  </div>
                )}
              </label>
            ))}
          </div>
        );

      case "true-false":
        return (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {["true", "false"].map((option) => (
              <label
                key={option}
                className={`flex items-center justify-center p-4 sm:p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${
                  userAnswer === option
                    ? "border-green-500 bg-green-50 shadow-md ring-2 ring-green-200"
                    : "border-gray-200 hover:border-green-400 hover:bg-green-50 hover:shadow-lg hover:ring-1 hover:ring-green-200"
                }`}
              >
                <input
                  type="radio"
                  name="answer"
                  value={option}
                  checked={userAnswer === option}
                  onChange={() => handleOptionSelect(option)}
                  className="sr-only"
                />
                <div className="flex items-center">
                  <div
                    className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 mr-2 sm:mr-3 flex items-center justify-center transition-all duration-200 ${
                      userAnswer === option
                        ? "border-green-500 bg-green-500 scale-110"
                        : "border-gray-300 group-hover:border-green-400"
                    }`}
                  >
                    {userAnswer === option && (
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                  <span className="text-sm sm:text-base text-gray-800 font-medium capitalize">
                    {option}
                  </span>
                </div>
                {userAnswer === option && (
                  <div className="flex items-center ml-2">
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
                  </div>
                )}
              </label>
            ))}
          </div>
        );

      case "text-input":
        return (
          <div>
            <input
              type="text"
              value={userAnswer}
              onChange={handleTextInputChange}
              placeholder="Type your answer here..."
              className="w-full p-3 sm:p-4 border-2 border-gray-200 rounded-lg focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200 text-base sm:text-lg transition-all duration-200 hover:border-green-300"
              autoFocus
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl max-w-4xl w-full mx-2 sm:mx-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 sm:p-6 rounded-t-xl sm:rounded-t-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4">
            <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-0 text-center sm:text-left">
              Interactive Quiz Challenge
            </h1>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 lg:space-x-4">
              <div
                className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold ${getLevelColor(
                  level
                )}`}
              >
                Level: {level.charAt(0).toUpperCase() + level.slice(1)}
              </div>
              <div className="bg-white bg-opacity-20 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                Question {questionNumber} of {totalQuestions}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-3 sm:mb-4">
            <div className="flex justify-between text-xs sm:text-sm mb-1 sm:mb-2">
              <span>Progress</span>
              <span>
                {questionNumber} of {totalQuestions}
              </span>
            </div>
            <div className="w-full bg-white bg-opacity-20 rounded-full h-1.5 sm:h-2">
              <div
                className="bg-white h-1.5 sm:h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center justify-center">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-xs sm:text-sm mr-1 sm:mr-2">Time Left:</span>
            <span
              className={`text-lg sm:text-xl lg:text-2xl font-bold ${getTimeColor()} ${
                timeLeft <= 5 ? "timer-warning" : ""
              }`}
            >
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Question Card */}
        <div className="p-4 sm:p-6 lg:p-8">
          <form onSubmit={handleSubmit}>
            {/* Question */}
            <div className="mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 leading-relaxed text-center sm:text-left">
                {question.question}
              </h2>
            </div>

            {/* Answer Options */}
            <div className="mb-6 sm:mb-8">{renderQuestionInput()}</div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={!userAnswer}
                className={`px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-200 w-full sm:w-auto ${
                  userAnswer
                    ? "bg-green-600 text-white hover:bg-green-700 transform hover:scale-105 shadow-lg"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Submit Answer
              </button>
            </div>
          </form>
        </div>

        {/* Score Display */}
        <div className="bg-gray-50 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-b-xl sm:rounded-b-2xl">
          <div className="flex items-center justify-center">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 mr-1 sm:mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
              />
            </svg>
            <span className="text-sm sm:text-base text-gray-600 font-semibold">
              Score: {score}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionScreen;

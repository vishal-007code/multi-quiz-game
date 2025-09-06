import React from 'react';

const EndScreen = ({
  score,
  level,
  levelScore,
  totalQuestions,
  requiredCorrect,
  onRestart,
  onRetry,
  highScore
}) => {
  const isLevelPassed = levelScore >= requiredCorrect;
  const isGameComplete = level === 'hard' && isLevelPassed;
  const isNewHighScore = score > highScore;

  const getPerformanceMessage = () => {
    if (isGameComplete) {
      return {
        title: "🎉 Congratulations!",
        subtitle: "You've completed all levels!",
        message: "You're a true quiz master!",
        color: "text-green-600"
      };
    } else if (isLevelPassed) {
      return {
        title: "🎊 Level Complete!",
        subtitle: "Great job!",
        message: `You passed the ${level} level with ${levelScore}/${totalQuestions} correct answers!`,
        color: "text-blue-600"
      };
    } else {
      return {
        title: "😔 Level Failed",
        subtitle: "Don't give up!",
        message: `You got ${levelScore}/${totalQuestions} correct. You need at least ${requiredCorrect} to pass.`,
        color: "text-red-600"
      };
    }
  };

  const performance = getPerformanceMessage();

  const getScoreColor = () => {
    if (score >= 100) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    if (score >= 100) return "Outstanding!";
    if (score >= 50) return "Good job!";
    return "Keep practicing!";
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full text-center">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${performance.color}`}>
            {performance.title}
          </h1>
          <p className="text-xl text-gray-600 mb-2">{performance.subtitle}</p>
          <p className="text-gray-500">{performance.message}</p>
        </div>

        {/* Score Display */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-yellow-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <span className="text-2xl font-bold text-gray-700">Final Score</span>
          </div>
          
          <div className={`text-6xl font-bold mb-4 ${getScoreColor()}`}>
            {score}
          </div>
          
          <p className="text-xl text-gray-600 mb-4">{getScoreMessage()}</p>
          
          {isNewHighScore && (
            <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <span className="font-bold text-yellow-800">New High Score!</span>
              </div>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-gray-800 mb-2">{levelScore}</div>
            <div className="text-sm text-gray-600">Correct Answers</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-gray-800 mb-2">{totalQuestions}</div>
            <div className="text-sm text-gray-600">Total Questions</div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="text-3xl font-bold text-gray-800 mb-2">
              {Math.round((levelScore / totalQuestions) * 100)}%
            </div>
            <div className="text-sm text-gray-600">Accuracy</div>
          </div>
        </div>

        {/* High Score Display */}
        {highScore > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <div className="flex items-center justify-center mb-2">
              <svg className="w-6 h-6 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <span className="text-lg font-semibold text-yellow-800">High Score</span>
            </div>
            <p className="text-3xl font-bold text-yellow-600">{highScore} points</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          {!isLevelPassed && (
            <button
              onClick={onRetry}
              className="w-full bg-yellow-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-yellow-600 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Retry {level.charAt(0).toUpperCase() + level.slice(1)} Level
            </button>
          )}
          
          <button
            onClick={onRestart}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-8 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            {isGameComplete ? 'Play Again' : 'Restart Quiz'}
          </button>
        </div>

        {/* Encouragement Message */}
        <div className="mt-8 text-sm text-gray-500">
          {isGameComplete ? (
            <p>🎉 You've mastered all levels! Challenge yourself again!</p>
          ) : isLevelPassed ? (
            <p>🚀 Ready for the next challenge? Keep going!</p>
          ) : (
            <p>💪 Practice makes perfect! Try again to improve your score!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EndScreen;

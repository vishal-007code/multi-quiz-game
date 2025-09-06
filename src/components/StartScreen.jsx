import React from 'react';

const StartScreen = ({ onStart, onResume, highScore, hasSavedProgress }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 max-w-2xl w-full mx-2 sm:mx-4 text-center">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3">
            Interactive Quiz Challenge
          </h1>
          <p className="text-base sm:text-lg text-gray-600 mb-3 sm:mb-4">
            Test your knowledge and learn something new!
          </p>
        </div>

        {/* High Score Display */}
        {highScore > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="flex items-center justify-center mb-1">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <span className="text-sm sm:text-base font-semibold text-yellow-800">High Score</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-yellow-600">{highScore} points</p>
          </div>
        )}

        {/* Game Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-purple-50 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow duration-200">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-xs sm:text-sm">Multiple Levels</h3>
            <p className="text-xs text-gray-600">Easy, Medium, and Hard difficulty levels</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow duration-200">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-xs sm:text-sm">Timer Challenge</h3>
            <p className="text-xs text-gray-600">15 seconds per question</p>
          </div>

          <div className="bg-green-50 rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow duration-200 sm:col-span-2 lg:col-span-1">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1 text-xs sm:text-sm">Scoring System</h3>
            <p className="text-xs text-gray-600">10/20/30 points per level</p>
          </div>
        </div>

        {/* Question Types Info */}
        <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
          <h3 className="font-semibold text-gray-800 mb-2 sm:mb-3 text-xs sm:text-sm">Question Types</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 text-xs">
            <div className="flex items-center justify-center sm:justify-start">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
              <span>Multiple Choice</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>True/False</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span>Text Input</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 sm:space-y-3">
          {hasSavedProgress && (
            <button
              onClick={onResume}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white text-base sm:text-lg font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg w-full"
            >
              Resume Game
            </button>
          )}
          <button
            onClick={onStart}
            className={`bg-gradient-to-r from-purple-600 to-blue-600 text-white text-base sm:text-lg font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-xl hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg w-full`}
          >
            {hasSavedProgress ? 'Start New Game' : 'Start Quiz'}
          </button>
        </div>

        {/* Instructions */}
        <div className="mt-4 sm:mt-6 text-xs text-gray-500 space-y-1">
          <p>• Answer questions within the time limit</p>
          <p>• Progress through levels by answering correctly</p>
          <p>• Your progress is automatically saved and can be resumed</p>
          {hasSavedProgress && <p>• Click "Resume Game" to continue where you left off</p>}
        </div>
      </div>
    </div>
  );
};

export default StartScreen;

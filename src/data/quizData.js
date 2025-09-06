export const quizData = {
  "easy": [
    {
      "id": 1,
      "type": "multiple-choice",
      "question": "Which of the following is a JavaScript Library?",
      "options": ["React", "CSS", "HTML", "Python"],
      "correctAnswer": "React"
    },
    {
      "id": 2,
      "type": "true-false",
      "question": "JavaScript is a compiled language.",
      "correctAnswer": "false"
    },
    {
      "id": 3,
      "type": "text-input",
      "question": "What does DOM stand for?",
      "correctAnswer": "Document Object Model"
    },
    {
      "id": 4,
      "type": "multiple-choice",
      "question": "Which method is used to add an element to the end of an array?",
      "options": ["push()", "pop()", "shift()", "unshift()"],
      "correctAnswer": "push()"
    }
  ],
  "medium": [
    {
      "id": 1,
      "type": "multiple-choice",
      "question": "Which company developed JavaScript?",
      "options": ["Microsoft", "Netscape", "Google", "Oracle"],
      "correctAnswer": "Netscape"
    },
    {
      "id": 2,
      "type": "true-false",
      "question": "JavaScript supports automatic memory management.",
      "correctAnswer": "true"
    },
    {
      "id": 3,
      "type": "text-input",
      "question": "What keyword is used to define a constant in JavaScript?",
      "correctAnswer": "const"
    },
    {
      "id": 4,
      "type": "multiple-choice",
      "question": "What is the result of typeof null in JavaScript?",
      "options": ["null", "object", "undefined", "string"],
      "correctAnswer": "object"
    }
  ],
  "hard": [
    {
      "id": 1,
      "type": "multiple-choice",
      "question": "Which method is used to add an element to the end of an array in JavaScript?",
      "options": ["push()", "pop()", "shift()", "unshift()"],
      "correctAnswer": "push()"
    },
    {
      "id": 2,
      "type": "true-false",
      "question": "JavaScript is single-threaded.",
      "correctAnswer": "true"
    },
    {
      "id": 3,
      "type": "text-input",
      "question": "What is the result of 0.1 + 0.2 === 0.3 in JavaScript?",
      "correctAnswer": "false"
    },
    {
      "id": 4,
      "type": "multiple-choice",
      "question": "What does the 'this' keyword refer to in JavaScript?",
      "options": ["The current function", "The global object", "The object that owns the function", "The parent object"],
      "correctAnswer": "The object that owns the function"
    }
  ]
};

export const levelConfig = {
  easy: { points: 10, requiredCorrect: 2, totalQuestions: 4 },
  medium: { points: 20, requiredCorrect: 2, totalQuestions: 4 },
  hard: { points: 30, requiredCorrect: 2, totalQuestions: 4 }
};

export const questionTimeLimit = 15;

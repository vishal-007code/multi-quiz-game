# Quiz Challenge

A comprehensive multi-level quiz game built with React and Tailwind CSS. Test your knowledge across different difficulty levels with various question types and compete for the highest score!

## 🎮 Features

### Core Gameplay
- **Multi-Level Progression**: Easy → Medium → Hard difficulty levels
- **Dynamic Question Types**: Multiple choice, True/False, and Text input questions
- **Configurable Questions**: Questions loaded from JSON configuration
- **Timer Challenge**: 15 seconds per question with visual countdown
- **Smart Scoring**: 10/20/30 points per level based on difficulty
- **Level Progression**: Must answer 2/4 questions correctly to advance

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Immediate Feedback**: Instant correct/incorrect feedback after each answer
- **Progress Tracking**: Visual progress bar and question counter
- **High Score System**: Persistent high score storage using localStorage
- **Retry Options**: Retry failed levels or restart the entire quiz
- **Beautiful UI**: Modern, clean design with smooth animations

### Technical Features
- **React Hooks**: Modern React with useState and useEffect
- **Component Architecture**: Modular, reusable components
- **Tailwind CSS**: Utility-first styling with custom animations
- **JSON Configuration**: Easy to modify questions and game settings
- **Accessibility**: Focus management and keyboard navigation
- **Performance**: Optimized rendering and state management

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd react-tailwind-css-starter-pack
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the quiz in your browser.

## 🎯 How to Play

1. **Start**: Click "Start Quiz" on the welcome screen
2. **Answer Questions**: Choose your answer within the 15-second time limit
3. **Get Feedback**: See immediate feedback on your answer
4. **Progress**: Answer at least 2 out of 4 questions correctly to advance
5. **Complete**: Finish all three levels to become a quiz master!

## 📁 Project Structure

```
src/
├── components/
│   ├── Quiz.jsx          # Main quiz component with game logic
│   ├── StartScreen.jsx   # Welcome screen with game info
│   ├── QuestionScreen.jsx # Question display and interaction
│   └── EndScreen.jsx     # Results and completion screen
├── data/
│   └── quizData.js       # Question configuration and settings
├── App.jsx               # Main app component
├── App.css              # Custom styles and animations
└── index.js             # React app entry point
```

## ⚙️ Configuration

### Adding Questions
Edit `src/data/quizData.js` to add or modify questions:

```javascript
export const quizData = {
  "easy": [
    {
      "id": 1,
      "type": "multiple-choice",
      "question": "Your question here?",
      "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
      "correctAnswer": "Option 1"
    },
    // ... more questions
  ],
  // ... other levels
};
```

### Question Types
- **multiple-choice**: Choose from 4 options
- **true-false**: Select True or False
- **text-input**: Type your answer (case-insensitive)

### Game Settings
Modify `levelConfig` in `quizData.js`:
- `points`: Points awarded per correct answer
- `requiredCorrect`: Minimum correct answers needed to pass
- `totalQuestions`: Number of questions per level

## 🎨 Customization

### Styling
The app uses Tailwind CSS with custom CSS for animations. Key customization points:
- Color schemes in component files
- Animations in `App.css`
- Responsive breakpoints using Tailwind classes

### Adding Features
- **New Question Types**: Extend the `renderQuestionInput` function in `QuestionScreen.jsx`
- **Different Scoring**: Modify the scoring logic in `Quiz.jsx`
- **Additional Levels**: Add new levels to `quizData.js` and update level progression logic

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📱 Responsive Design

The quiz is fully responsive and optimized for:
- **Desktop**: Full-featured experience with large cards and buttons
- **Tablet**: Adapted layout with appropriate sizing
- **Mobile**: Touch-friendly interface with stacked layouts

## 🏆 Scoring System

- **Easy Level**: 10 points per correct answer
- **Medium Level**: 20 points per correct answer  
- **Hard Level**: 30 points per correct answer
- **High Score**: Automatically saved and displayed

## 🔧 Technical Details

### State Management
- Centralized state in `Quiz.jsx` component
- Local state for UI interactions
- localStorage for persistent high scores

### Performance
- Optimized re-renders with proper dependency arrays
- Efficient question shuffling
- Smooth animations with CSS transitions

### Accessibility
- Keyboard navigation support
- Focus management
- Screen reader friendly
- High contrast color schemes

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests! Contributions are welcome.

## 🙏 Acknowledgments

- Built with React 18 and Tailwind CSS
- Icons from Heroicons
- Inspired by modern quiz applications
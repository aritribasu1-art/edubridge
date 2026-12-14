
import { useState } from 'react';
import {
  ClipboardCheck,
  CheckCircle,
  XCircle,
  Trophy,
  RotateCcw
} from 'lucide-react';

const questions = [
  {
    question: 'Which language is used to structure web pages?',
    options: ['Python', 'HTML', 'Java', 'C++'],
    answer: 'HTML'
  },
  {
    question: 'Which keyword declares a constant in JavaScript?',
    options: ['var', 'let', 'const', 'static'],
    answer: 'const'
  },
  {
    question: 'Which library is used to build React user interfaces?',
    options: ['React', 'Django', 'Laravel', 'Flask'],
    answer: 'React'
  },
  {
    question: 'Which SQL command retrieves data from a table?',
    options: ['INSERT', 'DELETE', 'UPDATE', 'SELECT'],
    answer: 'SELECT'
  },
  {
    question: 'Which symbol is used for single-line comments in JavaScript?',
    options: ['<!-- -->', '//', '**', '##'],
    answer: '//'
  }
];

function Tests() {
  const currentUser = JSON.parse(
    localStorage.getItem('edubridge_current_user') || 'null'
  );

  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleAnswer = (questionIndex, answer) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: answer
    }));
  };

  const handleSubmit = () => {
    if (!currentUser || currentUser.role !== 'student') {
      alert('Please log in using your student account.');
      return;
    }

    if (Object.keys(answers).length !== questions.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    const score = questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;

    const percentage = Math.round(
      (score / questions.length) * 100
    );

    const newResult = {
      id: `${currentUser.id}-${Date.now()}`,
      studentId: currentUser.id,
      studentName: currentUser.fullName,
      score,
      total: questions.length,
      percentage,
      date: new Date().toISOString()
    };

    const previousResults = JSON.parse(
      localStorage.getItem('edubridge_test_results') || '[]'
    );

    localStorage.setItem(
      'edubridge_test_results',
      JSON.stringify([...previousResults, newResult])
    );

    setResult(newResult);
  };

  const restartQuiz = () => {
    setAnswers({});
    setResult(null);
  };

  if (!currentUser || currentUser.role !== 'student') {
    return (
      <div className="dashboard-page">
        <h2>Please log in as a student to take tests.</h2>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span className="dashboard-welcome">EDUBRIDGE ASSESSMENTS</span>
          <h1>Tests & Quizzes 📝</h1>
          <p>Test your knowledge and track your learning progress.</p>
        </div>
        <div className="profile-icon">
          <ClipboardCheck size={30} />
        </div>
      </div>

      {!result ? (
        <>
          <div className="dashboard-section-heading">
            <h2>Web Development Quiz</h2>
            <p>5 multiple-choice questions · 5 marks</p>
          </div>

          {questions.map((question, index) => (
            <div className="dashboard-card" key={index}>
              <h3>
                {index + 1}. {question.question}
              </h3>

              <div className="quiz-options">
                {question.options.map((option) => (
                  <label key={option} className="quiz-option">
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() => handleAnswer(index, option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button className="register-btn" onClick={handleSubmit}>
            Submit Quiz
          </button>
        </>
      ) : (
        <div className="teacher-status-card">
          <div className="teacher-status-icon">
            <Trophy size={30} />
          </div>

          <div>
            <h2>Quiz Completed!</h2>
            <h3>
              Your Score: {result.score}/{result.total}
            </h3>
            <h3>{result.percentage}%</h3>

            <p>
              {result.percentage >= 80
                ? 'Excellent work! Keep it up!'
                : result.percentage >= 50
                  ? 'Good effort! Keep practising.'
                  : 'Keep learning and try again!'}
            </p>

            <button className="register-btn" onClick={restartQuiz}>
              <RotateCcw size={17} /> Try Again
            </button>
          </div>
        </div>
      )}

      <div className="dashboard-section-heading">
        <h2>Quiz Information</h2>
        <p>
          <CheckCircle size={16} /> Results are automatically saved
          to your student account.
        </p>
        <p>
          <XCircle size={16} /> Answer all questions before submitting.
        </p>
      </div>
    </div>
  );
}

export default Tests;

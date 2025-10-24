import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { quizData, quizConfig } from '../data/quizData';
import './Results.css';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const answers = location.state?.answers || [];

  if (answers.length === 0) {
    return (
      <div className="results-container">
        <div className="error-message">
          <h2>No quiz data found</h2>
          <button onClick={() => navigate('/')} className="home-btn">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const correctAnswers = answers.filter(answer => answer.isCorrect).length;
  const totalQuestions = answers.length;
  const score = Math.round((correctAnswers / totalQuestions) * 100);
  const passed = score >= quizConfig.passingScore;

  const getScoreColor = () => {
    if (score >= 80) return '#27ae60';
    if (score >= 60) return '#f39c12';
    return '#e74c3c';
  };

  const getScoreMessage = () => {
    if (score >= 90) return "Outstanding! 🌟";
    if (score >= 80) return "Excellent! 🎉";
    if (score >= 70) return "Good job! 👍";
    if (score >= 60) return "Well done! ✅";
    return "Keep practicing! 💪";
  };

  const getTimeStats = () => {
    const totalTime = answers.reduce((sum, answer) => sum + answer.timeSpent, 0);
    const averageTime = Math.round(totalTime / answers.length);
    return { totalTime, averageTime };
  };

  const timeStats = getTimeStats();

  const restartQuiz = () => {
    navigate('/quiz');
  };

  const goHome = () => {
    navigate('/');
  };

  return (
    <div className="results-container">
      <div className="results-content">
        <div className="results-header">
          <h1 className="results-title">🎯 Quiz Results</h1>
          <div className="score-display">
            <div 
              className="score-circle"
              style={{ borderColor: getScoreColor() }}
            >
              <span className="score-number" style={{ color: getScoreColor() }}>
                {score}%
              </span>
            </div>
            <div className="score-details">
              <h2 className="score-message" style={{ color: getScoreColor() }}>
                {getScoreMessage()}
              </h2>
              <p className="score-breakdown">
                {correctAnswers} out of {totalQuestions} correct
              </p>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>📊 Performance</h3>
            <div className="stat-item">
              <span>Score:</span>
              <span style={{ color: getScoreColor(), fontWeight: 'bold' }}>
                {score}%
              </span>
            </div>
            <div className="stat-item">
              <span>Status:</span>
              <span style={{ color: passed ? '#27ae60' : '#e74c3c' }}>
                {passed ? 'PASSED ✅' : 'FAILED ❌'}
              </span>
            </div>
            <div className="stat-item">
              <span>Passing Score:</span>
              <span>{quizConfig.passingScore}%</span>
            </div>
          </div>

          <div className="stat-card">
            <h3>⏱️ Time Analysis</h3>
            <div className="stat-item">
              <span>Total Time:</span>
              <span>{Math.floor(timeStats.totalTime / 60)}m {timeStats.totalTime % 60}s</span>
            </div>
            <div className="stat-item">
              <span>Average per Question:</span>
              <span>{timeStats.averageTime}s</span>
            </div>
            <div className="stat-item">
              <span>Time per Question:</span>
              <span>{quizConfig.timePerQuestion}s</span>
            </div>
          </div>
        </div>

        <div className="detailed-results">
          <h3>📝 Question Review</h3>
          <div className="questions-list">
            {answers.map((answer, index) => {
              const question = quizData.find(q => q.id === answer.questionId);
              return (
                <div key={index} className="question-review">
                  <div className="question-header">
                    <span className="question-number">Q{index + 1}</span>
                    <span className={`question-status ${answer.isCorrect ? 'correct' : 'incorrect'}`}>
                      {answer.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                    </span>
                  </div>
                  <p className="question-text">{question?.question}</p>
                  <div className="answer-details">
                    <div className="answer-row">
                      <span className="answer-label">Your Answer:</span>
                      <span className={`your-answer ${answer.isCorrect ? 'correct' : 'incorrect'}`}>
                        {answer.selectedAnswer !== null 
                          ? question?.options[answer.selectedAnswer] 
                          : 'No answer'
                        }
                      </span>
                    </div>
                    {!answer.isCorrect && (
                      <div className="answer-row">
                        <span className="answer-label">Correct Answer:</span>
                        <span className="correct-answer">
                          {question?.options[question.correctAnswer]}
                        </span>
                      </div>
                    )}
                    <div className="answer-row">
                      <span className="answer-label">Time Spent:</span>
                      <span className="time-spent">{answer.timeSpent}s</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="action-buttons">
          <button className="restart-btn" onClick={restartQuiz}>
            🔄 Retake Quiz
          </button>
          <button className="home-btn" onClick={goHome}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const startQuiz = () => {
    navigate('/quiz');
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="quiz-header">
          <h1 className="quiz-title">🧠 Knowledge Quiz Challenge</h1>
          <p className="quiz-subtitle">Test your knowledge across various topics!</p>
        </div>
        
        <div className="quiz-info">
          <div className="info-card">
            <h3>📊 Quiz Details</h3>
            <ul>
              <li><strong>Questions:</strong> 10 multiple choice</li>
              <li><strong>Time:</strong> 30 seconds per question</li>
              <li><strong>Topics:</strong> General Knowledge, Science, History</li>
              <li><strong>Passing Score:</strong> 60%</li>
            </ul>
          </div>
          
          <div className="info-card">
            <h3>🎯 Instructions</h3>
            <ul>
              <li>Read each question carefully</li>
              <li>Select the best answer</li>
              <li>You can't go back to previous questions</li>
              <li>Timer will be shown for each question</li>
              <li>Results will be displayed at the end</li>
            </ul>
          </div>
        </div>
        
        <div className="start-section">
          <button className="start-btn" onClick={startQuiz}>
            🚀 Start Quiz
          </button>
          <p className="good-luck">Good luck! 🍀</p>
        </div>
      </div>
    </div>
  );
};

export default Home;

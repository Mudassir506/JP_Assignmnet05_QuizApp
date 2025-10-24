import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { quizData, quizConfig } from '../data/quizData';
import './Quiz.css';

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(quizConfig.timePerQuestion);
  const [isAnswered, setIsAnswered] = useState(false);

  useEffect(() => {
    if (!isAnswered && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswerSubmit(null);
    }
  }, [timeLeft, isAnswered]);

  const handleAnswerSelect = (answerIndex) => {
    if (!isAnswered) {
      setSelectedAnswer(answerIndex);
    }
  };

  const handleAnswerSubmit = (answerIndex = selectedAnswer) => {
    if (isAnswered) return;

    const newAnswer = {
      questionId: quizData[currentQuestion].id,
      selectedAnswer: answerIndex,
      correctAnswer: quizData[currentQuestion].correctAnswer,
      isCorrect: answerIndex === quizData[currentQuestion].correctAnswer,
      timeSpent: quizConfig.timePerQuestion - timeLeft
    };

    setAnswers([...answers, newAnswer]);
    setIsAnswered(true);

    setTimeout(() => {
      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setTimeLeft(quizConfig.timePerQuestion);
        setIsAnswered(false);
      } else {
        navigate('/results', { state: { answers } });
      }
    }, 2000);
  };

  const handleNext = () => {
    handleAnswerSubmit();
  };

  const getProgressPercentage = () => {
    return ((currentQuestion + 1) / quizData.length) * 100;
  };

  const getTimeColor = () => {
    if (timeLeft <= 5) return '#e74c3c';
    if (timeLeft <= 10) return '#f39c12';
    return '#27ae60';
  };

  if (currentQuestion >= quizData.length) {
    return null;
  }

  const question = quizData[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <div className="progress-section">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          <span className="progress-text">
            Question {currentQuestion + 1} of {quizData.length}
          </span>
        </div>
        
        <div className="timer-section">
          <div 
            className="timer" 
            style={{ color: getTimeColor() }}
          >
            ⏱️ {timeLeft}s
          </div>
        </div>
      </div>

      <div className="question-section">
        <h2 className="question-text">{question.question}</h2>
        
        <div className="options-container">
          {question.options.map((option, index) => {
            let optionClass = 'option';
            
            if (isAnswered) {
              if (index === question.correctAnswer) {
                optionClass += ' correct';
              } else if (index === selectedAnswer && index !== question.correctAnswer) {
                optionClass += ' incorrect';
              }
            } else if (selectedAnswer === index) {
              optionClass += ' selected';
            }
            
            return (
              <button
                key={index}
                className={optionClass}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="explanation">
            <h4>💡 Explanation:</h4>
            <p>{question.explanation}</p>
          </div>
        )}

        {!isAnswered && selectedAnswer !== null && (
          <button className="submit-btn" onClick={handleNext}>
            Submit Answer
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;

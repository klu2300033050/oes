import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useExam } from "../context/ExamContext";
import { submitExamAnswers } from "../services/examService";
import "./style.css";

const ExamPage = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const { currentExam, examAnswers, updateAnswer, submitExam, examTimer, setExamTimer } = useExam();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(examTimer || 0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);

  // Use currentExam from context; if missing, we will try to fetch from mock or redirect

  useEffect(() => {
    // sync timer when examTimer from context changes
    setTimeLeft(examTimer || 0);
  }, [examTimer]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) {
        // user switched tab or minimized
        setTabSwitchCount((c) => c + 1);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && (currentExam || true)) {
      // Auto-submit when time runs out
      handleSubmit();
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionIndex, answer) => {
    updateAnswer(questionIndex, answer);
  };

  const handleNext = () => {
    const qlen = (currentExam && currentExam.questions && currentExam.questions.length) || 0;
    if (currentQuestion < qlen - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    if (!currentExam) return;
    setIsSubmitting(true);
    try {
      const userId = localStorage.getItem("userId");
      // Submit to backend if available; examService will handle failures
      await submitExamAnswers(currentExam.id, examAnswers, userId).catch(() => null);
      submitExam(examAnswers);
      navigate("/app/results");
    } catch (error) {
      console.error("Error submitting exam:", error);
      alert("Error submitting exam. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuestionClick = (index) => {
    setCurrentQuestion(index);
  };

  if (!currentExam) {
    return <div className="loading">No exam loaded. Please start the exam from the dashboard.</div>;
  }

  const currentQ = currentExam.questions[currentQuestion];
  const answeredQuestions = Object.keys(examAnswers).length;

  return (
    <div className="exam-page">
      <div className="exam-header">
        <h2>{mockExam.name}</h2>
        <div className="exam-info">
          <span className="time-left">Time Left: {formatTime(timeLeft)}</span>
          <span className="question-progress">
            Question {currentQuestion + 1} of {mockExam.questions.length}
          </span>
        </div>
      </div>

      <div className="exam-content">
        <div className="question-navigation">
          <h3>Question Navigation</h3>
          <div className="question-grid">
            {mockExam.questions.map((_, index) => (
              <button
                key={index}
                className={`question-btn ${
                  index === currentQuestion ? 'current' : ''
                } ${
                  examAnswers[index] ? 'answered' : ''
                }`}
                onClick={() => handleQuestionClick(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <p>Answered: {answeredQuestions}/{mockExam.questions.length}</p>
        </div>

        <div className="question-content">
          <div className="question">
            <h3>Question {currentQuestion + 1}</h3>
            <p>{currentQ.question}</p>

            {/* Render based on question type */}
            {currentQ.type === 'mcq' && (
              <div className="options">
                {currentQ.options.map((option, index) => (
                  <label key={index} className="option">
                    <input
                      type="radio"
                      name={`question-${currentQuestion}`}
                      value={option}
                      checked={examAnswers[currentQuestion] === option}
                      onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            {currentQ.type === 'essay' && (
              <div className="essay-answer">
                <textarea
                  placeholder="Write your answer here..."
                  value={examAnswers[currentQuestion] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion, e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="question-controls">
            <button 
              onClick={handlePrevious} 
              disabled={currentQuestion === 0}
              className="btn-secondary"
            >
              Previous
            </button>
            
            {currentQuestion === mockExam.questions.length - 1 ? (
              <button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className="btn-primary"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Exam'}
              </button>
            ) : (
              <button onClick={handleNext} className="btn-primary">
                Next
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="exam-footer">
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting}
          className="btn-danger"
        >
          Submit Exam Now
        </button>
      </div>
    </div>
  );
};

export default ExamPage;

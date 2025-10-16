import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useExam } from "../context/ExamContext";
import { getExamResults } from "../services/examService";
import "./style.css";

const Results = () => {
  const { resultId } = useParams();
  const { examHistory } = useExam();
  const [results, setResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const userId = localStorage.getItem("userId");
        const examResults = await getExamResults(userId);
        setResults(examResults);
        
        // If specific result ID is provided, find that result
        if (resultId) {
          const result = examResults.find(r => r.id === parseInt(resultId));
          setSelectedResult(result);
        }
      } catch (error) {
        console.error("Error fetching results:", error);
        // Use mock data for demo
        const mockResults = [
          {
            id: 1,
            examId: 1,
            examName: "Mathematics Quiz",
            score: 85,
            submittedAt: "2024-01-15 10:30:00",
            totalQuestions: 5,
            correctAnswers: 4,
            answers: {
              0: "4",
              1: "4", 
              2: "15",
              3: "3",
              4: "4"
            },
            questions: [
              {
                question: "What is 2 + 2?",
                options: ["3", "4", "5", "6"],
                correctAnswer: "4"
              },
              {
                question: "What is the square root of 16?",
                options: ["2", "4", "8", "16"],
                correctAnswer: "4"
              },
              {
                question: "Solve: 5 × 3 = ?",
                options: ["15", "8", "12", "18"],
                correctAnswer: "15"
              },
              {
                question: "What is 10 - 7?",
                options: ["2", "3", "4", "5"],
                correctAnswer: "3"
              },
              {
                question: "What is 8 ÷ 2?",
                options: ["3", "4", "5", "6"],
                correctAnswer: "4"
              }
            ]
          }
        ];
        setResults(mockResults);
        if (resultId) {
          const result = mockResults.find(r => r.id === parseInt(resultId));
          setSelectedResult(result);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [resultId]);

  const getScoreColor = (score) => {
    if (score >= 80) return "excellent";
    if (score >= 60) return "good";
    if (score >= 40) return "average";
    return "poor";
  };

  const getScoreMessage = (score) => {
    if (score >= 80) return "Excellent! Well done!";
    if (score >= 60) return "Good job! Keep it up!";
    if (score >= 40) return "Not bad, but you can do better!";
    return "You need to study more. Don't give up!";
  };

  if (loading) {
    return <div className="loading">Loading results...</div>;
  }

  if (selectedResult) {
    return (
      <div className="result-detail">
        <h2>Exam Result Details</h2>
        
        <div className="result-summary">
          <h3>{selectedResult.examName}</h3>
          <div className={`score-display ${getScoreColor(selectedResult.score)}`}>
            <span className="score-number">{selectedResult.score}%</span>
            <span className="score-message">{getScoreMessage(selectedResult.score)}</span>
          </div>
          <div className="result-stats">
            <p>Correct Answers: {selectedResult.correctAnswers}/{selectedResult.totalQuestions}</p>
            <p>Submitted: {selectedResult.submittedAt}</p>
          </div>
        </div>

        <div className="question-review">
          <h3>Question Review</h3>
          {selectedResult.questions.map((question, index) => {
            const userAnswer = selectedResult.answers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <div key={index} className={`question-review-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                <h4>Question {index + 1}</h4>
                <p className="question-text">{question.question}</p>
                
                <div className="options-review">
                  {question.options.map((option, optIndex) => {
                    let className = "option";
                    if (option === question.correctAnswer) className += " correct-answer";
                    if (option === userAnswer && !isCorrect) className += " wrong-answer";
                    if (option === userAnswer) className += " user-answer";
                    
                    return (
                      <div key={optIndex} className={className}>
                        <span>{option}</span>
                        {option === question.correctAnswer && <span className="label">Correct</span>}
                        {option === userAnswer && !isCorrect && <span className="label">Your Answer</span>}
                      </div>
                    );
                  })}
                </div>
                
                <div className="answer-status">
                  {isCorrect ? (
                    <span className="status correct">✓ Correct</span>
                  ) : (
                    <span className="status incorrect">✗ Incorrect</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        <button onClick={() => setSelectedResult(null)} className="btn-secondary">
          Back to Results
        </button>
      </div>
    );
  }

  return (
    <div className="results-page">
      <h2>My Exam Results</h2>
      
      {results.length > 0 ? (
        <div className="results-list">
          {results.map(result => (
            <div key={result.id} className="result-card">
              <div className="result-header">
                <h3>{result.examName}</h3>
                <div className={`score-badge ${getScoreColor(result.score)}`}>
                  {result.score}%
                </div>
              </div>
              
              <div className="result-details">
                <p>Score: {result.score}%</p>
                <p>Submitted: {result.submittedAt}</p>
                <p>Status: {result.score >= 40 ? 'Passed' : 'Failed'}</p>
              </div>
              
              <div className="result-actions">
                <button 
                  onClick={() => setSelectedResult(result)}
                  className="btn-primary"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No exam results found.</p>
          <p>Complete some exams to see your results here.</p>
        </div>
      )}
    </div>
  );
};

export default Results;

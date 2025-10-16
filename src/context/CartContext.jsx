import React, { createContext, useState, useContext } from "react";

// Create Exam Context
const ExamContext = createContext();

export const ExamProvider = ({ children }) => {
  const [enrolledExams, setEnrolledExams] = useState([]);
  const [examHistory, setExamHistory] = useState([]);
  const [currentExam, setCurrentExam] = useState(null);
  const [examAnswers, setExamAnswers] = useState({});
  const [examTimer, setExamTimer] = useState(null);

  // Function to enroll in an exam
  const enrollInExam = (exam) => {
    setEnrolledExams((prevExams) => [...prevExams, exam]);
  };

  // Function to unenroll from an exam
  const unenrollFromExam = (examId) => {
    setEnrolledExams((prevExams) => prevExams.filter((exam) => exam.id !== examId));
  };

  // Function to start an exam
  const startExam = (exam) => {
    setCurrentExam(exam);
    setExamAnswers({});
    // Set timer based on exam duration
    if (exam.duration) {
      setExamTimer(exam.duration * 60); // Convert minutes to seconds
    }
  };

  // Function to submit exam
  const submitExam = (answers) => {
    if (currentExam) {
      const result = {
        id: Date.now(),
        examId: currentExam.id,
        examName: currentExam.name,
        answers: answers,
        submittedAt: new Date().toLocaleString(),
        score: calculateScore(answers, currentExam.questions)
      };
      setExamHistory((prevHistory) => [...prevHistory, result]);
      setCurrentExam(null);
      setExamAnswers({});
      setExamTimer(null);
    }
  };

  // Function to calculate score
  const calculateScore = (answers, questions) => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  // Function to update answer
  const updateAnswer = (questionIndex, answer) => {
    setExamAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questionIndex]: answer
    }));
  };

  return (
    <ExamContext.Provider value={{ 
      enrolledExams, 
      enrollInExam, 
      unenrollFromExam, 
      examHistory, 
      currentExam,
      startExam,
      submitExam,
      examAnswers,
      updateAnswer,
      examTimer,
      setExamTimer
    }}>
      {children}
    </ExamContext.Provider>
  );
};

// Custom hook to use exam context
export const useExam = () => {
  return useContext(ExamContext);
};

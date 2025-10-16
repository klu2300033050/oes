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
    // Deep copy to avoid mutating original exam object
    const copied = JSON.parse(JSON.stringify(exam));
    // Randomize question order and options to help prevent cheating
    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    };

    if (copied.questions && Array.isArray(copied.questions)) {
      copied.questions = shuffle(copied.questions);
      copied.questions.forEach((q) => {
        if (q.options && Array.isArray(q.options)) {
          q.options = shuffle(q.options);
        }
      });
    }

    setCurrentExam(copied);
    setExamAnswers({});
    // Set timer based on exam duration (in minutes -> seconds)
    if (copied.duration) {
      setExamTimer(copied.duration * 60); // Convert minutes to seconds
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
    if (!questions || questions.length === 0) return 0;
    let correct = 0;
    let mcqCount = 0;
    questions.forEach((question, index) => {
      // Only grade MCQs automatically
      if (question.type === 'mcq') {
        mcqCount++;
        if (answers[index] === question.correctAnswer) {
          correct++;
        }
      }
    });
    // If there are no MCQs, return 0 (essays require manual grading)
    if (mcqCount === 0) return 0;
    return Math.round((correct / mcqCount) * 100);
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

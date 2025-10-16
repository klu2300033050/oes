import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useExam } from '../context/ExamContext';

const ExamDetails = ({ exam }) => {
  const { startExam, enrollInExam } = useExam();
  const navigate = useNavigate();

  const handleStart = () => {
    // Enroll and start exam
    enrollInExam(exam);
    startExam(exam);
    // Navigate to exam page
    navigate(`/app/exam/${exam.id}`);
  };

  return (
    <div className="exam-details-card">
      <h3>{exam.name}</h3>
      <p>{exam.description}</p>
      <p>Duration: {exam.duration} minutes</p>
      <p>Questions: {exam.totalQuestions || (exam.questions && exam.questions.length) || 'N/A'}</p>
      <div className="exam-actions">
        <button className="btn-primary" onClick={handleStart}>Start Exam</button>
      </div>
      <div className="anti-cheat-note">
        <small>
          Note: This exam will randomize questions/options and is time-limited. Please avoid switching tabs or copying answers to maintain exam integrity.
        </small>
      </div>
    </div>
  );
};

export default ExamDetails;

import React from "react";
import { useExam } from "../context/ExamContext";
import { useNavigate } from "react-router-dom";
import "./style.css"

const Cart = () => {
  const { enrolledExams, unenrollFromExam } = useExam();
  const navigate = useNavigate();

  const handleStartExam = (exam) => {
    navigate(`/app/exam/${exam.id}`);
  };

  return (
    <div className="dashboard">
      <h2>Enrolled Exams</h2>
      {enrolledExams.length === 0 ? (
        <p>You haven't enrolled in any exams yet.</p>
      ) : (
        <div className="exam-list">
          {enrolledExams.map((exam) => (
            <div key={exam.id} className="exam-item">
              <h4>{exam.name}</h4>
              <p>{exam.description}</p>
              <p>Duration: {exam.duration} minutes</p>
              <button onClick={() => handleStartExam(exam)} className="btn-success">
                Start Exam
              </button>
              <button onClick={() => unenrollFromExam(exam.id)} className="btn-danger">
                Unenroll
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;

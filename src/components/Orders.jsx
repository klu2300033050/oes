import React from "react";
import { useExam } from "../context/ExamContext";
import "./style.css"

const Orders = () => {
  const { examHistory } = useExam();

  return (
    <div className="dashboard">
      <h2>Exam History</h2>
      {examHistory.length === 0 ? (
        <p>No exam history available</p>
      ) : (
        <div className="results-list">
          {examHistory.map((result) => (
            <div key={result.id} className="result-item">
              <h4>{result.examName}</h4>
              <p>Score: {result.score}%</p>
              <p>Submitted: {result.submittedAt}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;

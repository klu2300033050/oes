import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

const Payment = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h2>Exam Submission</h2>
      <p>This page will handle exam submission when implemented.</p>
      <button onClick={() => navigate("/app/results")} className="btn-primary">
        View Results
      </button>
    </div>
  );
};

export default Payment;

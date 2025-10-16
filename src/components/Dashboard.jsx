import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useExam } from "../context/ExamContext";
import { getExams } from "../services/examService";
import "./style.css";

const Dashboard = () => {
  const { enrolledExams, examHistory } = useExam();
  const [availableExams, setAvailableExams] = useState([]);
  const [upcomingExams, setUpcomingExams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const exams = await getExams();
        setAvailableExams(exams);
        
        // Filter upcoming exams (mock logic - in real app, check dates)
        const upcoming = exams.filter(exam => 
          !enrolledExams.some(enrolled => enrolled.id === exam.id) &&
          exam.status === 'upcoming'
        );
        setUpcomingExams(upcoming);
      } catch (error) {
        console.error("Error fetching exams:", error);
        // Mock data for demo
        setAvailableExams([
          {
            id: 1,
            name: "Mathematics Quiz",
            description: "Basic mathematics concepts",
            duration: 30,
            status: "upcoming",
            totalQuestions: 20
          },
          {
            id: 2,
            name: "Science Test",
            description: "General science knowledge",
            duration: 45,
            status: "upcoming",
            totalQuestions: 25
          }
        ]);
        setUpcomingExams([
          {
            id: 1,
            name: "Mathematics Quiz",
            description: "Basic mathematics concepts",
            duration: 30,
            status: "upcoming",
            totalQuestions: 20
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, [enrolledExams]);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>
      
      <div className="dashboard-grid">
        {/* Upcoming Exams */}
        <div className="dashboard-card">
          <h3>Available Exams</h3>
          {upcomingExams.length > 0 ? (
            <div className="exam-list">
              {upcomingExams.map(exam => (
                <div key={exam.id} className="exam-item">
                  <h4>{exam.name}</h4>
                  <p>{exam.description}</p>
                  <p>Duration: {exam.duration} minutes</p>
                  <p>Questions: {exam.totalQuestions}</p>
                  <Link to={`/app/exam-details/${exam.id}`}>
                    <button className="btn-primary">View Details</button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p>No available exams at the moment.</p>
          )}
        </div>

        {/* Enrolled Exams */}
        <div className="dashboard-card">
          <h3>My Enrolled Exams</h3>
          {enrolledExams.length > 0 ? (
            <div className="exam-list">
              {enrolledExams.map(exam => (
                <div key={exam.id} className="exam-item">
                  <h4>{exam.name}</h4>
                  <p>{exam.description}</p>
                  <p>Duration: {exam.duration} minutes</p>
                  <Link to={`/app/exam/${exam.id}`}>
                    <button className="btn-success">Start Exam</button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p>You haven't enrolled in any exams yet.</p>
          )}
        </div>

        {/* Recent Results */}
        <div className="dashboard-card">
          <h3>Recent Results</h3>
          {examHistory.length > 0 ? (
            <div className="results-list">
              {examHistory.slice(0, 3).map(result => (
                <div key={result.id} className="result-item">
                  <h4>{result.examName}</h4>
                  <p>Score: {result.score}%</p>
                  <p>Submitted: {result.submittedAt}</p>
                  <Link to={`/app/result/${result.id}`}>
                    <button className="btn-secondary">View Details</button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p>No exam results yet.</p>
          )}
        </div>

        {/* Quick Stats */}
        <div className="dashboard-card">
          <h3>Quick Stats</h3>
          <div className="stats">
            <div className="stat-item">
              <span className="stat-number">{enrolledExams.length}</span>
              <span className="stat-label">Enrolled Exams</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{examHistory.length}</span>
              <span className="stat-label">Completed Exams</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">
                {examHistory.length > 0 
                  ? Math.round(examHistory.reduce((sum, result) => sum + result.score, 0) / examHistory.length)
                  : 0
                }%
              </span>
              <span className="stat-label">Average Score</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

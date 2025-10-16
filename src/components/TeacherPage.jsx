import React, { useState, useEffect } from "react";
import { useExam } from "../context/ExamContext";
import { getExams } from "../services/examService";
import "./style.css";

const TeacherPage = () => {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newExam, setNewExam] = useState({
    name: "",
    description: "",
    duration: 30,
    questions: []
  });

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const examData = await getExams();
        setExams(examData);
      } catch (error) {
        console.error("Error fetching exams:", error);
        // Mock data for demo
        setExams([
          {
            id: 1,
            name: "Mathematics Quiz",
            description: "Basic mathematics concepts",
            duration: 30,
            status: "active",
            totalQuestions: 5,
            enrolledStudents: 25,
            createdAt: "2024-01-10"
          },
          {
            id: 2,
            name: "Science Test",
            description: "General science knowledge",
            duration: 45,
            status: "draft",
            totalQuestions: 10,
            enrolledStudents: 0,
            createdAt: "2024-01-12"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchExams();
  }, []);

  const handleCreateExam = () => {
    const exam = {
      ...newExam,
      id: Date.now(),
      status: "draft",
      totalQuestions: newExam.questions.length,
      enrolledStudents: 0,
      createdAt: new Date().toLocaleDateString()
    };
    
    setExams([...exams, exam]);
    setNewExam({
      name: "",
      description: "",
      duration: 30,
      questions: []
    });
    setShowCreateForm(false);
  };

  const addQuestion = () => {
    setNewExam({
      ...newExam,
      questions: [
        ...newExam.questions,
        {
          question: "",
          options: ["", "", "", ""],
          correctAnswer: "",
          type: "mcq"
        }
      ]
    });
  };

  const updateQuestion = (index, field, value) => {
    const updatedQuestions = [...newExam.questions];
    if (field === "options") {
      updatedQuestions[index].options = value;
    } else {
      updatedQuestions[index][field] = value;
    }
    setNewExam({
      ...newExam,
      questions: updatedQuestions
    });
  };

  const removeQuestion = (index) => {
    const updatedQuestions = newExam.questions.filter((_, i) => i !== index);
    setNewExam({
      ...newExam,
      questions: updatedQuestions
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "status-active";
      case "draft": return "status-draft";
      case "completed": return "status-completed";
      default: return "status-draft";
    }
  };

  if (loading) {
    return <div className="loading">Loading teacher dashboard...</div>;
  }

  return (
    <div className="teacher-page">
      <div className="teacher-header">
        <h2>Teacher Dashboard</h2>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="btn-primary"
        >
          Create New Exam
        </button>
      </div>

      {showCreateForm && (
        <div className="create-exam-form">
          <h3>Create New Exam</h3>
          
          <div className="form-group">
            <label>Exam Name:</label>
            <input
              type="text"
              value={newExam.name}
              onChange={(e) => setNewExam({...newExam, name: e.target.value})}
              placeholder="Enter exam name"
            />
          </div>

          <div className="form-group">
            <label>Description:</label>
            <textarea
              value={newExam.description}
              onChange={(e) => setNewExam({...newExam, description: e.target.value})}
              placeholder="Enter exam description"
            />
          </div>

          <div className="form-group">
            <label>Duration (minutes):</label>
            <input
              type="number"
              value={newExam.duration}
              onChange={(e) => setNewExam({...newExam, duration: parseInt(e.target.value)})}
              min="1"
            />
          </div>

          <div className="questions-section">
            <h4>Questions</h4>
            {newExam.questions.map((question, qIndex) => (
              <div key={qIndex} className="question-form">
                <div className="form-group">
                  <label>Question {qIndex + 1}:</label>
                  <input
                    type="text"
                    value={question.question}
                    onChange={(e) => updateQuestion(qIndex, "question", e.target.value)}
                    placeholder="Enter question"
                  />
                </div>

                <div className="form-group">
                  <label>Options:</label>
                  {question.options.map((option, oIndex) => (
                    <input
                      key={oIndex}
                      type="text"
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...question.options];
                        newOptions[oIndex] = e.target.value;
                        updateQuestion(qIndex, "options", newOptions);
                      }}
                      placeholder={`Option ${oIndex + 1}`}
                    />
                  ))}
                </div>

                <div className="form-group">
                  <label>Correct Answer:</label>
                  <select
                    value={question.correctAnswer}
                    onChange={(e) => updateQuestion(qIndex, "correctAnswer", e.target.value)}
                  >
                    <option value="">Select correct answer</option>
                    {question.options.map((option, index) => (
                      <option key={index} value={option}>
                        {option || `Option ${index + 1}`}
                      </option>
                    ))}
                  </select>
                </div>

                <button 
                  onClick={() => removeQuestion(qIndex)}
                  className="btn-danger btn-small"
                >
                  Remove Question
                </button>
              </div>
            ))}

            <button onClick={addQuestion} className="btn-secondary">
              Add Question
            </button>
          </div>

          <div className="form-actions">
            <button onClick={handleCreateExam} className="btn-primary">
              Create Exam
            </button>
            <button 
              onClick={() => setShowCreateForm(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="exams-list">
        <h3>My Exams</h3>
        
        {exams.length > 0 ? (
          <div className="exams-grid">
            {exams.map(exam => (
              <div key={exam.id} className="exam-card">
                <div className="exam-header">
                  <h4>{exam.name}</h4>
                  <span className={`status-badge ${getStatusColor(exam.status)}`}>
                    {exam.status}
                  </span>
                </div>
                
                <div className="exam-details">
                  <p>{exam.description}</p>
                  <p>Duration: {exam.duration} minutes</p>
                  <p>Questions: {exam.totalQuestions}</p>
                  <p>Enrolled Students: {exam.enrolledStudents}</p>
                  <p>Created: {exam.createdAt}</p>
                </div>
                
                <div className="exam-actions">
                  <button className="btn-primary btn-small">Edit</button>
                  <button className="btn-secondary btn-small">View Results</button>
                  <button className="btn-danger btn-small">Delete</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>No exams created yet.</p>
        )}
      </div>

      <div className="teacher-stats">
        <h3>Statistics</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{exams.length}</span>
            <span className="stat-label">Total Exams</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {exams.filter(exam => exam.status === 'active').length}
            </span>
            <span className="stat-label">Active Exams</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {exams.reduce((sum, exam) => sum + exam.enrolledStudents, 0)}
            </span>
            <span className="stat-label">Total Enrollments</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherPage;

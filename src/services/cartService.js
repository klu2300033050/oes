import axios from "axios";

const API_URL = "http://localhost:8080/api/enrollments";

const API_BASE = "http://localhost:8080/api/enrollments";

export const enrollInExam = async (userId, examId) => {
  return await axios.post(`${API_BASE}/enroll`, {
    userId,
    examId
  });
};

export const getEnrolledExams = async (userId) => {
  const response = await axios.get(`${API_BASE}/user/${userId}`);
  return response.data;
};

export const unenrollFromExam = async (userId, examId) => {
  return await axios.delete(`${API_BASE}/unenroll/${userId}/${examId}`);
};

// Get exam enrollment status
export const getEnrollmentStatus = async (userId, examId) => {
    try {
        const response = await axios.get(`${API_URL}/status/${userId}/${examId}`);
        return response.data;
    } catch (error) {
        console.error("Error getting enrollment status", error);
        return false;
    }
};


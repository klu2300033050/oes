import axios from "axios";

const API_BASE_URL = "http://localhost:8085/api/exams";  // Backend API URL

// Fetch exams by category (upcoming, active, completed, or all)
export const getExams = async (category = "") => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${category}`);
    return response.data;  // Return exams array
  } catch (error) {
    console.error("Error fetching exams:", error);
    return []; // Return empty array on error
  }
};

// Get exam details by ID
export const getExamById = async (examId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/details/${examId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching exam details:", error);
    return null;
  }
};

// Submit exam answers
export const submitExamAnswers = async (examId, answers, userId) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/submit`, {
      examId,
      answers,
      userId
    });
    return response.data;
  } catch (error) {
    console.error("Error submitting exam:", error);
    throw error;
  }
};

// Get exam results
export const getExamResults = async (userId) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/results/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching exam results:", error);
    return [];
  }
};

import { useState } from 'react'
import './App.css'
import Login from './components/Login';
import Signup from './components/Signup';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import LandingPage from './components/LandingPage';
import AboutUs from './components/Aboutus';
import Dashboard from './components/Dashboard';
import ExamPage from './components/ExamPage';
import ExamDetails from './components/ExamDetails';
import Results from './components/Results';
import TeacherPage from './components/TeacherPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
    <Router basename="/S118_CICD">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        
        {/* Protected Routes with Layout */}
        <Route path="/app" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="about-us" element={<AboutUs />} />
          
          {/* Student Routes */}
          <Route path="dashboard" element={
            <ProtectedRoute allowedRoles={['student']}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="exam/:examId" element={
            <ProtectedRoute allowedRoles={['student']}>
              <ExamPage />
            </ProtectedRoute>
          } />
          
          <Route path="results" element={
            <ProtectedRoute allowedRoles={['student']}>
              <Results />
            </ProtectedRoute>
          } />
          
          <Route path="result/:resultId" element={
            <ProtectedRoute allowedRoles={['student']}>
              <Results />
            </ProtectedRoute>
          } />
          
          <Route path="available-exams" element={
            <ProtectedRoute allowedRoles={['student']}>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="exam-details/:examId" element={
            <ProtectedRoute allowedRoles={['student']}>
              <ExamDetails />
            </ProtectedRoute>
          } />
          
          <Route path="enrolled-exams" element={
            <ProtectedRoute allowedRoles={['student']}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          {/* Teacher Routes */}
          <Route path="teacher-dashboard" element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <TeacherPage />
            </ProtectedRoute>
          } />
          
          <Route path="create-exam" element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <TeacherPage />
            </ProtectedRoute>
          } />
          
          <Route path="manage-exams" element={
            <ProtectedRoute allowedRoles={['teacher']}>
              <TeacherPage />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App

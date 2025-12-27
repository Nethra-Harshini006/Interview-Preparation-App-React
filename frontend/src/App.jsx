import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import LearningResources from './pages/LearningResources';
import Quiz from './pages/Quiz';
import Dashboard from './pages/Dashboard';
import About from './pages/About';
import StudyPlanner from './pages/StudyPlanner';
import MockInterview from './pages/MockInterview';

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
  };

  const getPageClass = () => {
    const path = location.pathname;
    if (path === '/') return 'page-home';
    if (path === '/learning') return 'page-learning';
    if (path === '/quiz') return 'page-quiz';
    if (path === '/dashboard') return 'page-dashboard';
    if (path === '/about') return 'page-about';
    if (path === '/login') return 'page-login';
    if (path === '/signup') return 'page-signup';
    if (path === '/study-planner') return 'page-dashboard';
    if (path === '/mock-interview') return 'page-quiz';
    return '';
  };

  return (
    <div className={`app ${getPageClass()}`}>
      <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={!isAuthenticated ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
          <Route path="/signup" element={!isAuthenticated ? <Signup onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
          
          <Route path="/learning" element={isAuthenticated ? <LearningResources /> : <Navigate to="/login" />} />
          <Route path="/quiz" element={isAuthenticated ? <Quiz /> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/study-planner" element={isAuthenticated ? <StudyPlanner /> : <Navigate to="/login" />} />
          <Route path="/mock-interview" element={isAuthenticated ? <MockInterview /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

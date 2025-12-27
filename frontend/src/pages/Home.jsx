import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  return (
    <div>
      {/* Floating Shapes */}
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">PrepMaster</h1>
          <p className="hero-subtitle">
            Master your interview skills with AI-powered quizzes and comprehensive learning resources
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            {user ? (
              <>
                <button onClick={() => navigate('/learning')} className="btn btn-primary">
                  Start Learning
                </button>
                <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
                  View Dashboard
                </button>
              </>
            ) : (
              <>
                <button onClick={() => navigate('/signup')} className="btn btn-primary">
                  Get Started
                </button>
                <button onClick={() => navigate('/login')} className="btn btn-outline">
                  Login
                </button>
              </>
            )}
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">10+</div>
              <p>Learning Topics</p>
            </div>
            <div className="stat-card">
              <div className="stat-number">100+</div>
              <p>Practice Questions</p>
            </div>
            <div className="stat-card">
              <div className="stat-number">AI</div>
              <p>Powered Quizzes</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container" style={{ marginTop: '4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Comprehensive Learning
            </h3>
            <p>Access curated content covering HR, Technical, Behavioral, and System Design topics.</p>
          </div>
          
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Smart Quizzes
            </h3>
            <p>Take AI-generated quizzes tailored to each topic with instant feedback and scoring.</p>
          </div>
          
          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Track Progress
            </h3>
            <p>Monitor your performance with detailed analytics and improvement suggestions.</p>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Study Planner
            </h3>
            <p>Plan and schedule your study sessions with our comprehensive study planning system.</p>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Mock Interviews
            </h3>
            <p>Practice with AI-powered interview simulation for technical, behavioral, and HR rounds.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
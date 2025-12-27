import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="page-about" style={{ minHeight: '100vh' }}>
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>

      <div className="container" style={{ paddingTop: '2rem' }}>
        {/* Hero Section */}
        <div className="text-center mb-4">
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚀 About PrepMaster</h1>
          <p style={{ fontSize: '1.4rem', color: 'var(--text-light)', maxWidth: '800px', margin: '0 auto' }}>
            Empowering students and professionals to ace their interviews with confidence
          </p>
        </div>

        {/* Mission Section */}
        <div className="card" style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>🎯 Our Mission</h2>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text)' }}>
            We believe that everyone deserves the opportunity to showcase their true potential. 
            PrepMaster bridges the gap between knowledge and confidence, providing comprehensive 
            interview preparation tools that adapt to your learning style and pace.
          </p>
        </div>

        {/* Features Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🧠</div>
              <h3 style={{ fontSize: '1.8rem' }}>AI-Powered Learning</h3>
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              Our intelligent quiz system adapts to your learning patterns, focusing on areas 
              where you need the most improvement. Get personalized feedback and recommendations.
            </p>
          </div>

          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
              <h3 style={{ fontSize: '1.8rem' }}>Comprehensive Content</h3>
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              From technical concepts to behavioral questions, our curated content covers 
              all aspects of modern interviews across various industries and roles.
            </p>
          </div>

          <div className="card">
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📊</div>
              <h3 style={{ fontSize: '1.8rem' }}>Progress Tracking</h3>
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
              Monitor your improvement with detailed analytics, performance metrics, 
              and insights that help you identify strengths and areas for growth.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="card" style={{ marginBottom: '3rem' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '2rem' }}>📈 Impact & Growth</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '0.5rem' }}>10,000+</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Students Helped</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--secondary)', marginBottom: '0.5rem' }}>95%</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Success Rate</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--accent)', marginBottom: '0.5rem' }}>500+</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Companies Covered</p>
            </div>
            <div>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--warning)', marginBottom: '0.5rem' }}>24/7</div>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>Learning Support</p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="card" style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>👥 Built by Learners, for Learners</h2>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '2rem' }}>
            Our team consists of experienced software engineers, HR professionals, and educators 
            who understand the challenges of modern interviews. We've been in your shoes and 
            created PrepMaster to be the resource we wished we had.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ padding: '0.5rem 1rem', background: 'var(--gradient-primary)', color: 'white', borderRadius: '20px' }}>Software Engineering</span>
            <span style={{ padding: '0.5rem 1rem', background: 'var(--gradient-secondary)', color: 'white', borderRadius: '20px' }}>HR Expertise</span>
            <span style={{ padding: '0.5rem 1rem', background: 'var(--gradient-accent)', color: 'white', borderRadius: '20px' }}>Educational Design</span>
          </div>
        </div>

        {/* CTA Section */}
        <div className="card" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>🎯 Ready to Start Your Journey?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: 'var(--text-light)' }}>
            Join thousands of successful candidates who've transformed their interview skills with PrepMaster
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/signup')} className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              🚀 Start Learning Today
            </button>
            <button onClick={() => navigate('/learning')} className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              📚 Explore Resources
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(userData);
    fetchHistory(userData.id);
  }, []);

  const fetchHistory = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/quiz/user/${userId}`);
      setQuizzes(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching history", err);
      setLoading(false);
    }
  };

  const calculateStats = () => {
    if (quizzes.length === 0) return { total: 0, avg: 0, best: 0 };
    const total = quizzes.length;
    const avg = Math.round(quizzes.reduce((acc, curr) => acc + (curr.score / curr.questions.length * 100), 0) / total);
    // Best score logic (simple: max score)
    const best = Math.max(...quizzes.map(q => q.score)); 
    // Note: Best score here is raw number. Could be percentage.
    
    return { total, avg, best };
  };

  const stats = calculateStats();

  if (loading) return <div className="text-center mt-4">Loading dashboard...</div>;

  return (
    <div className="mt-4">
      <div className="card mb-4" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #a29bfe 100%)', color: 'white' }}>
        <h2 style={{ color: 'white' }}>Welcome back, {user?.name}!</h2>
        <p style={{ color: 'rgba(255,255,255,0.9)' }}>Ready to ace your next specific interview? Let's get practicing.</p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
           <button onClick={() => navigate('/learning')} className="btn" style={{ background: 'white', color: 'var(--primary)' }}>Start New Learning</button>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card text-center">
          <h4 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>Total Quizzes</h4>
          <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{stats.total}</span>
        </div>
        <div className="card text-center">
          <h4 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>Average Score</h4>
          <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{stats.avg}%</span>
        </div>
        <div className="card text-center">
          <h4 style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>Best Score</h4>
          <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>{stats.best}</span>
        </div>
      </div>

      <h3 className="mb-4">Recent Actvity</h3>
      
      {quizzes.length === 0 ? (
        <div className="card text-center">
          <p>You haven't taken any quizzes yet.</p>
          <button onClick={() => navigate('/learning')} className="btn btn-outline mt-4">Go to Learning</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0, color: 'var(--text)' }}>{quiz.topicName}</h4>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-light)' }}>
                  {new Date(quiz.date).toLocaleDateString()} &bull; {new Date(quiz.date).toLocaleTimeString()}
                </p>
              </div>
              <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
                 <div style={{ 
                    background: quiz.score >= (quiz.questions.length * 0.7) ? 'var(--secondary)' : 'var(--accent)', 
                    color: 'white', 
                    padding: '0.2rem 0.8rem', 
                    borderRadius: '20px', 
                    fontWeight: 'bold',
                    fontSize: '0.9rem',
                    marginBottom: '0.3rem'
                  }}>
                  {Math.round((quiz.score / quiz.questions.length) * 100)}%
                </div>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                  {quiz.score}/{quiz.questions.length} Correct
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LearningResources = () => {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/topics');
      if (res.data.length === 0) {
        await axios.post('http://localhost:5000/api/topics/seed');
        const retryRes = await axios.get('http://localhost:5000/api/topics');
        setTopics(retryRes.data);
      } else {
        setTopics(res.data);
      }
      setLoading(false);
    } catch (err) {
      console.error('Error fetching topics:', err);
      setLoading(false);
    }
  };

  const handleStartQuiz = (topicName) => {
    navigate('/quiz', { state: { topicName } });
  };

  if (loading) return (
    <div className="flex-center mt-4" style={{ minHeight: '60vh' }}>
      <div className="card text-center">
        <h3>📚 Loading learning resources...</h3>
      </div>
    </div>
  );

  return (
    <div className="mt-4">
      <div className="text-center mb-4">
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎓 Learning Hub</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>Choose a topic and start your learning journey</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem', alignItems: 'start', maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Enhanced Sidebar */}
        <div className="card" style={{ position: 'sticky', top: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.5rem' }}>📋 Topics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {topics.map(topic => (
              <button 
                key={topic._id}
                onClick={() => setSelectedTopic(topic)}
                className={`btn ${selectedTopic?._id === topic._id ? 'btn-primary' : 'btn-outline'}`}
                style={{ 
                  textAlign: 'left', 
                  padding: '1rem',
                  borderRadius: '12px',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '1.2rem' }}>📖</span>
                  <span style={{ fontWeight: '500' }}>{topic.topicName}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Content Area */}
        <div className="card" style={{ minHeight: '500px', position: 'relative' }}>
          {selectedTopic ? (
            <div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '2rem',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <h2 style={{ margin: 0, fontSize: '2.2rem' }}>{selectedTopic.topicName}</h2>
                <button 
                  onClick={() => handleStartQuiz(selectedTopic.topicName)} 
                  className="btn btn-secondary"
                  style={{ 
                    padding: '1rem 1.5rem',
                    fontSize: '1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  🧠 Generate Quiz
                </button>
              </div>
              
              <div style={{ 
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(240, 147, 251, 0.1) 100%)',
                padding: '2rem',
                borderRadius: '15px',
                marginBottom: '2rem'
              }}>
                <div 
                  dangerouslySetInnerHTML={{ __html: selectedTopic.content }} 
                  style={{ 
                    lineHeight: '1.8', 
                    fontSize: '1.1rem',
                    color: 'var(--text)'
                  }}
                />
              </div>
            </div>
          ) : (
            <div className="flex-center" style={{ 
              height: '100%', 
              flexDirection: 'column', 
              textAlign: 'center',
              minHeight: '400px'
            }}>
              <div style={{ 
                background: 'url("https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                marginBottom: '2rem',
                opacity: '0.3'
              }}></div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>📚 Ready to Learn?</h3>
              <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>Select a topic from the sidebar to begin</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningResources;

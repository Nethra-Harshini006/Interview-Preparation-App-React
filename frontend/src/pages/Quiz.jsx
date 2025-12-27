import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const topicName = location.state?.topicName;
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!topicName) {
      navigate('/learning');
      return;
    }
    fetchQuestions();
  }, [topicName, navigate]);

  const fetchQuestions = async () => {
    try {
      console.log('Fetching questions for topic:', topicName);
      const res = await axios.post('http://localhost:5000/api/quiz/generate', { topicName });
      console.log('Received questions:', res.data);
      setQuestions(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching quiz", err);
      setLoading(false);
    }
  };

  const handleOptionSelect = (option) => {
    setAnswers({
      ...answers,
      [currentQuestionIndex]: option
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
     if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    let calculatedScore = 0;
    const finalQuestions = questions.map((q, index) => {
      const userAnswer = answers[index];
      if (userAnswer === q.correctAnswer) {
        calculatedScore++;
      }
      return { ...q, userAnswer };
    });

    setScore(calculatedScore);

    // Save to DB
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      await axios.post('http://localhost:5000/api/quiz/save', {
        userId: user.id,
        topicName,
        questions: finalQuestions,
        score: calculatedScore
      });
    } catch (err) {
      console.error("Error saving quiz", err);
    }
  };

  if (loading) return (
    <div className="flex-center mt-4" style={{ minHeight: '60vh' }}>
      <div className="card text-center">
        <h3>🎯 Generating Quiz...</h3>
        <div style={{ 
          width: '50px', 
          height: '50px', 
          border: '3px solid var(--primary)', 
          borderTop: '3px solid transparent', 
          borderRadius: '50%', 
          animation: 'spin 1s linear infinite',
          margin: '1rem auto'
        }}></div>
      </div>
    </div>
  );

  if (score !== null) {
    return (
      <div className="flex-center mt-4">
        <div className="card text-center" style={{ maxWidth: '600px', width: '100%' }}>
          <h2 style={{ color: 'var(--primary)' }}>Quiz Completed!</h2>
          <h3 className="mt-4">Your Score: <span style={{ color: 'var(--secondary)', fontSize: '3rem' }}>{score} / {questions.length}</span></h3>
          <p className="mb-4">Great job keeping up with your studies!</p>
          
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ marginRight: '1rem' }}>Go to Dashboard</button>
          <button onClick={() => navigate('/learning')} className="btn btn-outline">Back to Learning</button>
        </div>
      </div>
    );
  }

  if (!questions || questions.length === 0) {
    return (
      <div className="text-center mt-4">
        <h3>No questions available for this topic yet.</h3>
        <button onClick={() => navigate('/learning')} className="btn btn-primary mt-2">Back to Learning</button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  if (!currentQuestion) return <div>Error loading question.</div>;

  return (
    <div className="flex-center mt-4">
      <div className="card" style={{ maxWidth: '800px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h3 style={{ color: 'var(--text-light)' }}>Topic: <span style={{ color: 'var(--primary)' }}>{topicName}</span></h3>
          <span style={{ fontWeight: 'bold', color: 'var(--text-light)' }}>Question {currentQuestionIndex + 1} of {questions.length}</span>
        </div>

        <h2 style={{ marginBottom: '2rem' }}>{currentQuestion.question}</h2>

        <div style={{ display: 'grid', gap: '1rem' }}>
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionSelect(option)}
              className={`btn`}
              style={{ 
                textAlign: 'left', 
                border: '2px solid #eee',
                backgroundColor: answers[currentQuestionIndex] === option ? 'var(--primary)' : 'white',
                color: answers[currentQuestionIndex] === option ? 'white' : 'var(--text)',
                borderColor: answers[currentQuestionIndex] === option ? 'var(--primary)' : '#eee'
              }}
            >
              {option}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          <button 
            onClick={handlePrev} 
            disabled={currentQuestionIndex === 0}
            className="btn btn-outline"
          >
            Previous
          </button>
          
          {currentQuestionIndex === questions.length - 1 ? (
             <button 
              onClick={handleSubmit} 
              className="btn btn-secondary"
              disabled={!answers[currentQuestionIndex]}
            >
              Submit Quiz
            </button>
          ) : (
            <button 
              onClick={handleNext} 
              className="btn btn-primary"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;

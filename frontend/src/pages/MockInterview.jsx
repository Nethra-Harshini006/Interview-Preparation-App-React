import React, { useState, useEffect, useRef } from 'react';

const MockInterview = () => {
  const [interviewType, setInterviewType] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [score, setScore] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  
  const timerRef = useRef(null);
  const recognitionRef = useRef(null);

  const interviewQuestions = {
    'technical': [
      {
        question: "Explain the difference between let, const, and var in JavaScript.",
        expectedPoints: ["Block scope vs function scope", "Hoisting behavior", "Reassignment rules", "Temporal dead zone"],
        difficulty: "medium"
      },
      {
        question: "How would you optimize a slow-performing React application?",
        expectedPoints: ["React.memo", "useMemo and useCallback", "Code splitting", "Virtual scrolling", "Bundle analysis"],
        difficulty: "hard"
      },
      {
        question: "Describe how you would design a URL shortener like bit.ly.",
        expectedPoints: ["Database design", "Hashing algorithm", "Caching strategy", "Rate limiting", "Analytics"],
        difficulty: "hard"
      },
      {
        question: "What is the difference between SQL and NoSQL databases?",
        expectedPoints: ["ACID properties", "Schema flexibility", "Scalability", "Use cases", "Examples"],
        difficulty: "medium"
      },
      {
        question: "Explain the concept of closures in JavaScript with an example.",
        expectedPoints: ["Lexical scoping", "Function returning function", "Variable access", "Practical use cases"],
        difficulty: "medium"
      }
    ],
    'behavioral': [
      {
        question: "Tell me about a time when you had to work with a difficult team member.",
        expectedPoints: ["Specific situation", "Actions taken", "Communication approach", "Positive outcome", "Lessons learned"],
        difficulty: "medium"
      },
      {
        question: "Describe a challenging project you worked on and how you overcame obstacles.",
        expectedPoints: ["Project context", "Specific challenges", "Problem-solving approach", "Results achieved", "Skills developed"],
        difficulty: "medium"
      },
      {
        question: "How do you handle tight deadlines and pressure?",
        expectedPoints: ["Time management", "Prioritization", "Stress management", "Communication", "Examples"],
        difficulty: "easy"
      },
      {
        question: "Tell me about a time you failed and what you learned from it.",
        expectedPoints: ["Honest failure example", "Root cause analysis", "Lessons learned", "Applied improvements", "Growth mindset"],
        difficulty: "hard"
      },
      {
        question: "Describe your leadership style and give an example.",
        expectedPoints: ["Leadership philosophy", "Specific example", "Team impact", "Adaptability", "Results"],
        difficulty: "medium"
      }
    ],
    'hr': [
      {
        question: "Why do you want to work for our company?",
        expectedPoints: ["Company research", "Value alignment", "Career goals", "Specific contributions", "Enthusiasm"],
        difficulty: "medium"
      },
      {
        question: "What are your greatest strengths and how do they apply to this role?",
        expectedPoints: ["Relevant strengths", "Specific examples", "Job relevance", "Impact stories", "Self-awareness"],
        difficulty: "easy"
      },
      {
        question: "Where do you see yourself in 5 years?",
        expectedPoints: ["Career progression", "Skill development", "Leadership goals", "Industry involvement", "Realistic timeline"],
        difficulty: "easy"
      },
      {
        question: "Why are you leaving your current position?",
        expectedPoints: ["Positive framing", "Growth opportunities", "Career advancement", "No negativity", "Future focus"],
        difficulty: "medium"
      },
      {
        question: "What motivates you in your work?",
        expectedPoints: ["Intrinsic motivation", "Professional growth", "Impact creation", "Learning opportunities", "Team collaboration"],
        difficulty: "easy"
      }
    ]
  };

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setTranscript(prev => prev + ' ' + finalTranscript);
          setUserAnswer(prev => prev + ' ' + finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, []);

  const startInterview = () => {
    if (!interviewType) return;
    setInterviewStarted(true);
    setCurrentQuestion(interviewQuestions[interviewType][0].question);
    setQuestionIndex(0);
    setAnswers([]);
    setInterviewComplete(false);
    setTimeElapsed(0);
    setQuestionStartTime(Date.now());
    
    timerRef.current = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
  };

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition not supported in this browser');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
      setTranscript('');
    }
  };

  const analyzeAnswer = (answer, questionData) => {
    const words = answer.toLowerCase().split(' ').filter(word => word.length > 2);
    const wordCount = words.length;
    
    const pointsFound = questionData.expectedPoints.filter(point => 
      point.toLowerCase().split(' ').some(keyword => 
        words.some(word => word.includes(keyword.toLowerCase()) || keyword.toLowerCase().includes(word))
      )
    );

    const lengthScore = Math.min(100, Math.max(20, wordCount * 2));
    const contentScore = (pointsFound.length / questionData.expectedPoints.length) * 100;
    const difficultyMultiplier = questionData.difficulty === 'hard' ? 1.2 : questionData.difficulty === 'medium' ? 1.1 : 1.0;
    
    const finalScore = Math.min(100, Math.round((lengthScore * 0.4 + contentScore * 0.6) * difficultyMultiplier));

    return {
      score: finalScore,
      wordCount,
      pointsFound,
      pointsMissed: questionData.expectedPoints.filter(point => !pointsFound.includes(point)),
      feedback: generateDetailedFeedback(finalScore, wordCount, pointsFound, questionData)
    };
  };

  const generateDetailedFeedback = (score, wordCount, pointsFound, questionData) => {
    const feedback = [];
    
    if (score >= 80) {
      feedback.push("Excellent answer! You covered the key points comprehensively.");
    } else if (score >= 60) {
      feedback.push("Good answer! You addressed most important aspects.");
    } else if (score >= 40) {
      feedback.push("Decent attempt, but could be more detailed.");
    } else {
      feedback.push("Consider expanding your answer with more specific details.");
    }

    if (wordCount < 50) {
      feedback.push("Try to provide more detailed explanations (aim for 100-200 words).");
    } else if (wordCount > 300) {
      feedback.push("Good detail, but try to be more concise for better impact.");
    }

    if (pointsFound.length > 0) {
      feedback.push(`Great job covering: ${pointsFound.join(', ')}`);
    }

    const missedPoints = questionData.expectedPoints.filter(point => !pointsFound.includes(point));
    if (missedPoints.length > 0) {
      feedback.push(`Consider mentioning: ${missedPoints.slice(0, 2).join(', ')}`);
    }

    return feedback;
  };

  const nextQuestion = () => {
    if (!userAnswer.trim()) return;

    const questionTime = Math.round((Date.now() - questionStartTime) / 1000);
    const currentQuestionData = interviewQuestions[interviewType][questionIndex];
    const analysis = analyzeAnswer(userAnswer, currentQuestionData);

    const newAnswer = {
      question: currentQuestion,
      answer: userAnswer,
      timeSpent: questionTime,
      analysis,
      timestamp: new Date().toISOString()
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);

    if (questionIndex < interviewQuestions[interviewType].length - 1) {
      setQuestionIndex(questionIndex + 1);
      setCurrentQuestion(interviewQuestions[interviewType][questionIndex + 1].question);
      setUserAnswer('');
      setTranscript('');
      setQuestionStartTime(Date.now());
    } else {
      completeInterview(updatedAnswers);
    }
  };

  const completeInterview = (finalAnswers) => {
    setInterviewComplete(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    
    const avgScore = finalAnswers.reduce((acc, ans) => acc + ans.analysis.score, 0) / finalAnswers.length;
    setScore(Math.round(avgScore));
    
    const overallFeedback = generateOverallFeedback(finalAnswers, timeElapsed);
    setFeedback(overallFeedback);
    
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      const interviewResult = {
        userId: user.id,
        type: interviewType,
        score: Math.round(avgScore),
        answers: finalAnswers,
        totalTime: timeElapsed,
        feedback: overallFeedback,
        date: new Date().toISOString()
      };
      
      const savedInterviews = JSON.parse(localStorage.getItem('mockInterviews') || '[]');
      savedInterviews.push(interviewResult);
      localStorage.setItem('mockInterviews', JSON.stringify(savedInterviews));
    }
  };

  const generateOverallFeedback = (finalAnswers, totalTime) => {
    const avgScore = finalAnswers.reduce((acc, ans) => acc + ans.analysis.score, 0) / finalAnswers.length;
    const avgWordsPerAnswer = finalAnswers.reduce((acc, ans) => acc + ans.analysis.wordCount, 0) / finalAnswers.length;
    const avgTimePerQuestion = totalTime / finalAnswers.length;
    
    const feedback = [];
    
    if (avgScore >= 80) {
      feedback.push("Outstanding performance! You demonstrated strong knowledge and communication skills.");
    } else if (avgScore >= 60) {
      feedback.push("Solid performance! You showed good understanding with room for improvement.");
    } else {
      feedback.push("Keep practicing! Focus on providing more detailed and structured answers.");
    }

    if (avgTimePerQuestion < 60) {
      feedback.push("Consider taking more time to think and provide comprehensive answers.");
    } else if (avgTimePerQuestion > 180) {
      feedback.push("Work on being more concise while maintaining key points.");
    } else {
      feedback.push("Good pacing! You took appropriate time for each question.");
    }

    if (avgWordsPerAnswer >= 100) {
      feedback.push("Excellent communication! You provided detailed explanations.");
    } else {
      feedback.push("Try to elaborate more on your answers with specific examples.");
    }

    return feedback;
  };

  const resetInterview = () => {
    setInterviewStarted(false);
    setInterviewComplete(false);
    setCurrentQuestion('');
    setUserAnswer('');
    setTranscript('');
    setScore(null);
    setAnswers([]);
    setQuestionIndex(0);
    setTimeElapsed(0);
    setFeedback([]);
    if (timerRef.current) clearInterval(timerRef.current);
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (interviewComplete) {
    return (
      <div className="mt-4">
        <div className="flex-center">
          <div className="card" style={{ maxWidth: '900px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Interview Complete!</h2>
            
            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
              <div className="stat-card">
                <div className="stat-number" style={{ color: score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444' }}>
                  {score}%
                </div>
                <p>Overall Score</p>
              </div>
              <div className="stat-card">
                <div className="stat-number">{answers.length}</div>
                <p>Questions</p>
              </div>
              <div className="stat-card">
                <div className="stat-number">{formatTime(timeElapsed)}</div>
                <p>Total Time</p>
              </div>
              <div className="stat-card">
                <div className="stat-number">
                  {Math.round(answers.reduce((acc, ans) => acc + ans.analysis.wordCount, 0) / answers.length)}
                </div>
                <p>Avg Words</p>
              </div>
            </div>

            <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Overall Feedback</h3>
              <div style={{ padding: '1.5rem', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '12px' }}>
                {feedback.map((item, index) => (
                  <p key={index} style={{ margin: '0.5rem 0' }}>{item}</p>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Question Analysis</h3>
              {answers.map((answer, index) => (
                <div key={index} style={{ 
                  padding: '1rem', 
                  background: 'rgba(255, 255, 255, 0.3)', 
                  borderRadius: '8px', 
                  marginBottom: '1rem',
                  border: `2px solid ${answer.analysis.score >= 80 ? '#10b981' : answer.analysis.score >= 60 ? '#f59e0b' : '#ef4444'}`
                }}>
                  <h4 style={{ margin: '0 0 0.5rem 0' }}>Q{index + 1}: Score {answer.analysis.score}%</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                    Time: {formatTime(answer.timeSpent)} | Words: {answer.analysis.wordCount}
                  </p>
                  <div style={{ fontSize: '0.9rem' }}>
                    {answer.analysis.feedback.map((fb, fbIndex) => (
                      <p key={fbIndex} style={{ margin: '0.25rem 0' }}>{fb}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={resetInterview} className="btn btn-primary">
                New Interview
              </button>
              <button onClick={() => window.location.href = '/dashboard'} className="btn btn-secondary">
                View Dashboard
              </button>
              <button onClick={() => window.location.href = '/study-planner'} className="btn btn-outline">
                Plan Study
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!interviewStarted) {
    return (
      <div className="mt-4">
        <div className="text-center mb-4">
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Mock Interview Simulator</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>AI-powered interview practice with real-time feedback</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          
          <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>Choose Interview Type</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {Object.keys(interviewQuestions).map(type => (
                <button
                  key={type}
                  onClick={() => setInterviewType(type)}
                  className={`btn ${interviewType === type ? 'btn-primary' : 'btn-outline'}`}
                  style={{ textAlign: 'left', padding: '1.5rem' }}
                >
                  <div>
                    <strong style={{ fontSize: '1.2rem' }}>
                      {type === 'technical' && 'Technical Interview'}
                      {type === 'behavioral' && 'Behavioral Interview'}
                      {type === 'hr' && 'HR Interview'}
                    </strong>
                    <p style={{ margin: '0.5rem 0', fontSize: '0.9rem', opacity: 0.8 }}>
                      {type === 'technical' && 'Test your technical knowledge and problem-solving skills'}
                      {type === 'behavioral' && 'Assess your soft skills and past experiences using STAR method'}
                      {type === 'hr' && 'General questions about motivation, goals, and cultural fit'}
                    </p>
                    <p style={{ margin: '0.5rem 0', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                      {interviewQuestions[type].length} questions • AI-powered feedback
                    </p>
                  </div>
                </button>
              ))}
            </div>
            
            {interviewType && (
              <button
                onClick={startInterview}
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: '1.5rem', padding: '1rem', fontSize: '1.1rem' }}
              >
                Start {interviewType.charAt(0).toUpperCase() + interviewType.slice(1)} Interview
              </button>
            )}
          </div>

          <div className="card">
            <h3 style={{ marginBottom: '1.5rem' }}>Features & Tips</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid #10b981' }}>
                <h4 style={{ margin: 0, color: '#10b981' }}>Speech Recognition</h4>
                <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Practice speaking your answers with voice-to-text</p>
              </div>
              
              <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', border: '1px solid #3b82f6' }}>
                <h4 style={{ margin: 0, color: '#3b82f6' }}>Real-time Timer</h4>
                <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Track your response time for each question</p>
              </div>
              
              <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '12px', border: '1px solid #f59e0b' }}>
                <h4 style={{ margin: 0, color: '#f59e0b' }}>AI Analysis</h4>
                <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Get detailed feedback on content and delivery</p>
              </div>
              
              <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', border: '1px solid #8b5cf6' }}>
                <h4 style={{ margin: 0, color: '#8b5cf6' }}>Performance Tracking</h4>
                <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Monitor progress and identify improvement areas</p>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '12px' }}>
              <h4 style={{ margin: '0 0 0.5rem 0' }}>Pro Tips:</h4>
              <ul style={{ margin: 0, paddingLeft: '1.5rem', fontSize: '0.9rem' }}>
                <li>Use the STAR method for behavioral questions</li>
                <li>Aim for 1-2 minutes per answer</li>
                <li>Speak clearly and at a moderate pace</li>
                <li>Provide specific examples and quantify results</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestionData = interviewQuestions[interviewType][questionIndex];
  const progress = ((questionIndex + 1) / interviewQuestions[interviewType].length) * 100;

  return (
    <div className="mt-4">
      <div className="flex-center">
        <div className="card" style={{ maxWidth: '1000px', width: '100%' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>
                {interviewType.charAt(0).toUpperCase() + interviewType.slice(1)} Interview
              </h3>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-light)' }}>
                Question {questionIndex + 1} of {interviewQuestions[interviewType].length} • 
                Difficulty: {currentQuestionData.difficulty}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  {formatTime(timeElapsed)}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Total Time</div>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>Progress</span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{Math.round(progress)}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'var(--gradient-primary)',
                  transition: 'width 0.3s ease'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '2rem', padding: '2rem', background: 'rgba(255, 255, 255, 0.5)', borderRadius: '15px' }}>
            <h2 style={{ marginBottom: '1rem', color: 'var(--primary)', fontSize: '1.8rem' }}>
              {currentQuestion}
            </h2>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                Expected points: {currentQuestionData.expectedPoints.length}
              </span>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                Recommended time: 1-2 minutes
              </span>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <label className="form-label" style={{ margin: 0 }}>Your Answer</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {recognitionRef.current && (
                  <button
                    onClick={toggleSpeechRecognition}
                    className={`btn ${isListening ? 'btn-secondary' : 'btn-outline'}`}
                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                  >
                    {isListening ? 'Stop Listening' : 'Start Speaking'}
                  </button>
                )}
              </div>
            </div>
            
            <textarea
              className="form-control"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer here or use speech recognition... Be specific and use examples."
              rows={8}
              style={{ resize: 'vertical', fontSize: '1rem' }}
            />
            
            {isListening && transcript && (
              <div style={{ 
                marginTop: '0.5rem', 
                padding: '0.5rem', 
                background: 'rgba(59, 130, 246, 0.1)', 
                borderRadius: '8px',
                fontSize: '0.9rem',
                color: 'var(--text-light)'
              }}>
                Listening: {transcript}
              </div>
            )}
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                <span>Words: {userAnswer.split(' ').filter(word => word.length > 0).length}</span>
                <span>Characters: {userAnswer.length}</span>
                <span>Time on question: {formatTime(questionStartTime ? Math.round((Date.now() - questionStartTime) / 1000) : 0)}</span>
              </div>
              <button
                onClick={nextQuestion}
                disabled={!userAnswer.trim()}
                className="btn btn-primary"
                style={{ 
                  opacity: userAnswer.trim() ? 1 : 0.5,
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem'
                }}
              >
                {questionIndex < interviewQuestions[interviewType].length - 1 ? 'Next Question' : 'Complete Interview'}
              </button>
            </div>
          </div>

          <div style={{ 
            padding: '1rem', 
            background: 'rgba(245, 158, 11, 0.1)', 
            borderRadius: '12px', 
            border: '1px solid #f59e0b',
            fontSize: '0.9rem'
          }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: '#f59e0b' }}>Consider covering these points:</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {currentQuestionData.expectedPoints.map((point, index) => (
                <span
                  key={index}
                  style={{
                    padding: '0.25rem 0.75rem',
                    background: 'rgba(245, 158, 11, 0.2)',
                    borderRadius: '12px',
                    fontSize: '0.8rem'
                  }}
                >
                  {point}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockInterview;
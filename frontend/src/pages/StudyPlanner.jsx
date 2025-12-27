import React, { useState, useEffect } from 'react';

const StudyPlanner = () => {
  const [studyPlan, setStudyPlan] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showAIPlanner, setShowAIPlanner] = useState(false);
  const [aiPlanData, setAiPlanData] = useState({
    interviewDate: '',
    currentLevel: 'beginner',
    focusAreas: [],
    hoursPerDay: 2
  });
  const [newTask, setNewTask] = useState({
    topic: '',
    date: '',
    duration: 60,
    priority: 'medium',
    type: 'study'
  });

  const topics = [
    'JavaScript Fundamentals', 'React Hooks', 'Node.js Backend', 'System Design',
    'Data Structures', 'Algorithms', 'Database Design', 'API Development',
    'Behavioral Questions', 'HR Interview', 'Technical Communication', 'Problem Solving'
  ];

  useEffect(() => {
    loadStudyPlan();
  }, []);

  const loadStudyPlan = () => {
    const saved = localStorage.getItem('studyPlan');
    if (saved) setStudyPlan(JSON.parse(saved));
  };

  const saveStudyPlan = (plan) => {
    localStorage.setItem('studyPlan', JSON.stringify(plan));
    setStudyPlan(plan);
  };

  const addTask = () => {
    if (!newTask.topic || !newTask.date) return;
    
    const task = {
      id: Date.now(),
      ...newTask,
      created: new Date().toISOString(),
      completed: false
    };
    
    const updated = [...studyPlan, task];
    saveStudyPlan(updated);
    setNewTask({ topic: '', date: '', duration: 60, priority: 'medium', type: 'study' });
  };

  const toggleTaskComplete = (taskId) => {
    const updated = studyPlan.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    saveStudyPlan(updated);
  };

  const deleteTask = (taskId) => {
    const updated = studyPlan.filter(task => task.id !== taskId);
    saveStudyPlan(updated);
  };

  const generateAIPlan = () => {
    if (!aiPlanData.interviewDate) return;

    const interviewDate = new Date(aiPlanData.interviewDate);
    const today = new Date();
    const daysUntilInterview = Math.ceil((interviewDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntilInterview <= 0) {
      alert('Interview date must be in the future!');
      return;
    }

    const aiGeneratedTasks = [];
    const selectedTopics = aiPlanData.focusAreas.length > 0 ? aiPlanData.focusAreas : topics.slice(0, 8);
    
    // Generate study schedule based on days available
    const studyDays = Math.min(daysUntilInterview - 1, 30); // Max 30 days plan
    const tasksPerDay = Math.ceil(selectedTopics.length / studyDays);
    
    selectedTopics.forEach((topic, index) => {
      const dayOffset = Math.floor(index / tasksPerDay);
      const studyDate = new Date(today);
      studyDate.setDate(today.getDate() + dayOffset + 1);
      
      // Study session
      aiGeneratedTasks.push({
        id: Date.now() + index * 2,
        topic: `Study: ${topic}`,
        date: studyDate.toISOString().split('T')[0],
        duration: aiPlanData.hoursPerDay * 60,
        priority: index < 4 ? 'high' : 'medium',
        type: 'study',
        created: new Date().toISOString(),
        completed: false,
        aiGenerated: true
      });

      // Practice session (every other topic)
      if (index % 2 === 0) {
        const practiceDate = new Date(studyDate);
        practiceDate.setDate(studyDate.getDate() + 1);
        
        aiGeneratedTasks.push({
          id: Date.now() + index * 2 + 1,
          topic: `Practice: ${topic}`,
          date: practiceDate.toISOString().split('T')[0],
          duration: 30,
          priority: 'medium',
          type: 'practice',
          created: new Date().toISOString(),
          completed: false,
          aiGenerated: true
        });
      }
    });

    // Add mock interview sessions
    const mockInterviewDates = [
      Math.floor(daysUntilInterview * 0.3),
      Math.floor(daysUntilInterview * 0.6),
      Math.floor(daysUntilInterview * 0.9)
    ];

    mockInterviewDates.forEach((dayOffset, index) => {
      const mockDate = new Date(today);
      mockDate.setDate(today.getDate() + dayOffset);
      
      aiGeneratedTasks.push({
        id: Date.now() + 1000 + index,
        topic: `Mock Interview - Round ${index + 1}`,
        date: mockDate.toISOString().split('T')[0],
        duration: 60,
        priority: 'high',
        type: 'mock-interview',
        created: new Date().toISOString(),
        completed: false,
        aiGenerated: true
      });
    });

    const updated = [...studyPlan, ...aiGeneratedTasks];
    saveStudyPlan(updated);
    setShowAIPlanner(false);
    alert(`Generated ${aiGeneratedTasks.length} study tasks for your ${daysUntilInterview}-day preparation plan!`);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getTasksForDate = (date) => {
    if (!date) return [];
    const dateStr = date.toISOString().split('T')[0];
    return studyPlan.filter(task => task.date === dateStr);
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getTypeIcon = (type) => {
    switch(type) {
      case 'study': return 'Study';
      case 'practice': return 'Practice';
      case 'mock-interview': return 'Interview';
      case 'review': return 'Review';
      default: return 'Task';
    }
  };

  const selectedDateTasks = studyPlan.filter(task => task.date === selectedDate);
  const completedTasks = studyPlan.filter(task => task.completed);
  const totalStudyHours = Math.round(completedTasks.reduce((acc, task) => acc + task.duration, 0) / 60);

  return (
    <div className="mt-4">
      <div className="text-center mb-4">
        <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Study Planner</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>Plan your interview preparation with AI assistance</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card">
          <div className="stat-number">{studyPlan.length}</div>
          <p>Total Tasks</p>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedTasks.length}</div>
          <p>Completed</p>
        </div>
        <div className="stat-card">
          <div className="stat-number">{totalStudyHours}h</div>
          <p>Study Hours</p>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {studyPlan.length > 0 ? Math.round((completedTasks.length / studyPlan.length) * 100) : 0}%
          </div>
          <p>Progress</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem', alignItems: 'start' }}>
        
        {/* Calendar View */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3>Calendar View</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                className="btn btn-outline"
                style={{ padding: '0.5rem' }}
              >
                ←
              </button>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold', minWidth: '150px', textAlign: 'center' }}>
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
              <button
                onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                className="btn btn-outline"
                style={{ padding: '0.5rem' }}
              >
                →
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', background: '#e5e7eb', borderRadius: '8px', overflow: 'hidden' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ padding: '0.5rem', background: 'var(--primary)', color: 'white', textAlign: 'center', fontSize: '0.9rem', fontWeight: 'bold' }}>
                {day}
              </div>
            ))}
            
            {getDaysInMonth(currentMonth).map((date, index) => {
              const tasksForDate = date ? getTasksForDate(date) : [];
              const isSelected = date && date.toISOString().split('T')[0] === selectedDate;
              const isToday = date && date.toDateString() === new Date().toDateString();
              
              return (
                <div
                  key={index}
                  onClick={() => date && setSelectedDate(date.toISOString().split('T')[0])}
                  style={{
                    padding: '0.5rem',
                    background: date ? (isSelected ? 'var(--primary)' : isToday ? '#fef3c7' : 'white') : '#f9fafb',
                    color: date ? (isSelected ? 'white' : 'var(--text)') : 'transparent',
                    cursor: date ? 'pointer' : 'default',
                    minHeight: '60px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {date && (
                    <>
                      <span style={{ fontWeight: isToday ? 'bold' : 'normal' }}>{date.getDate()}</span>
                      {tasksForDate.length > 0 && (
                        <div style={{ display: 'flex', gap: '2px', marginTop: '2px', flexWrap: 'wrap' }}>
                          {tasksForDate.slice(0, 3).map(task => (
                            <div
                              key={task.id}
                              style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                background: getPriorityColor(task.priority),
                                opacity: task.completed ? 0.5 : 1
                              }}
                            />
                          ))}
                          {tasksForDate.length > 3 && (
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-light)' }}>+{tasksForDate.length - 3}</span>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* AI Study Planner */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>AI Study Planner</h3>
            {!showAIPlanner ? (
              <button
                onClick={() => setShowAIPlanner(true)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Generate AI Study Plan
              </button>
            ) : (
              <div>
                <div className="form-group">
                  <label className="form-label">Interview Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={aiPlanData.interviewDate}
                    onChange={(e) => setAiPlanData({...aiPlanData, interviewDate: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Current Level</label>
                  <select
                    className="form-control"
                    value={aiPlanData.currentLevel}
                    onChange={(e) => setAiPlanData({...aiPlanData, currentLevel: e.target.value})}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Study Hours/Day</label>
                  <select
                    className="form-control"
                    value={aiPlanData.hoursPerDay}
                    onChange={(e) => setAiPlanData({...aiPlanData, hoursPerDay: parseInt(e.target.value)})}
                  >
                    <option value={1}>1 hour</option>
                    <option value={2}>2 hours</option>
                    <option value={3}>3 hours</option>
                    <option value={4}>4 hours</option>
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <button onClick={generateAIPlan} className="btn btn-secondary" style={{ flex: 1 }}>
                    Generate Plan
                  </button>
                  <button onClick={() => setShowAIPlanner(false)} className="btn btn-outline" style={{ flex: 1 }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Add Manual Task */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Add Task</h3>
            <div className="form-group">
              <select
                className="form-control"
                value={newTask.topic}
                onChange={(e) => setNewTask({...newTask, topic: e.target.value})}
              >
                <option value="">Select Topic</option>
                {topics.map(topic => (
                  <option key={topic} value={topic}>{topic}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <input
                type="date"
                className="form-control"
                value={newTask.date}
                onChange={(e) => setNewTask({...newTask, date: e.target.value})}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
              <select
                className="form-control"
                value={newTask.duration}
                onChange={(e) => setNewTask({...newTask, duration: parseInt(e.target.value)})}
              >
                <option value={30}>30 min</option>
                <option value={60}>1 hour</option>
                <option value={90}>1.5 hours</option>
                <option value={120}>2 hours</option>
              </select>
              
              <select
                className="form-control"
                value={newTask.priority}
                onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <button onClick={addTask} className="btn btn-primary" style={{ width: '100%' }}>
              Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Selected Date Tasks */}
      {selectedDateTasks.length > 0 && (
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>
            Tasks for {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {selectedDateTasks.map(task => (
              <div
                key={task.id}
                style={{
                  padding: '1rem',
                  border: `2px solid ${getPriorityColor(task.priority)}`,
                  borderRadius: '12px',
                  background: task.completed ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.5)',
                  opacity: task.completed ? 0.7 : 1,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--primary)' }}>{getTypeIcon(task.type)}</span>
                  <div>
                    <h4 style={{ 
                      margin: 0, 
                      textDecoration: task.completed ? 'line-through' : 'none',
                      color: task.completed ? 'var(--text-light)' : 'var(--text)'
                    }}>
                      {task.topic}
                    </h4>
                    <p style={{ margin: '0.5rem 0', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                      {task.duration} minutes • {task.priority} priority
                      {task.aiGenerated && ' • AI Generated'}
                    </p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => toggleTaskComplete(task.id)}
                    className={`btn ${task.completed ? 'btn-outline' : 'btn-secondary'}`}
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="btn"
                    style={{ 
                      padding: '0.5rem 1rem', 
                      background: '#fee2e2', 
                      color: '#dc2626',
                      border: '2px solid #fecaca'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
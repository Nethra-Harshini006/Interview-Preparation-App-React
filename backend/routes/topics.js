const express = require('express');
const router = express.Router();
const LearningTopic = require('../models/LearningTopic');
const fs = require('fs');
const path = require('path');

// Get all topics
router.get('/', async (req, res) => {
  try {
    const topics = await LearningTopic.find();
    res.json(topics);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// Seed from JSON + Add External API Topics
router.post('/seed', async (req, res) => {
  try {
    // 1. Load local data
    const dataPath = path.join(__dirname, '../data/interviewData.json');
    const rawData = fs.readFileSync(dataPath);
    const localTopics = JSON.parse(rawData);

    // 2. Add dynamic topics that use external API
    const apiTopic1 = {
      topicName: 'CS Trivia (External API)',
      content: `
         <h3>Computer Science Trivia</h3>
         <p>This topic pulls questions dynamically from the <strong>Open Trivia Database API</strong> (Category: Computers).</p>
         <div style="background: #e0f7fa; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
           <h4>📚 API Powered</h4>
           <a href="https://opentdb.com/" target="_blank">Open Trivia Database</a>
         </div>
       `
    };

    const apiTopic2 = {
      topicName: 'Math Aptitude (External API)',
      content: `
         <h3>Mathematical Aptitude</h3>
         <p>Test your logical and mathematical skills. Questions sourced dynamically from Open Trivia DB (Category: Math).</p>
         <div style="background: #fff9c4; padding: 1rem; border-radius: 8px; margin-top: 1rem;">
           <h4>📚 API Powered</h4>
           <a href="https://opentdb.com/" target="_blank">Open Trivia Database</a>
         </div>
       `
    };

    const allTopics = [...localTopics, apiTopic1, apiTopic2];

    // Clear and Insert
    await LearningTopic.deleteMany({});

    const topicsToInsert = allTopics.map(t => ({
      topicName: t.topicName,
      content: t.content
    }));

    await LearningTopic.insertMany(topicsToInsert);
    res.json({ msg: 'Topics seeded: ' + topicsToInsert.length + ' topics loaded.' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;

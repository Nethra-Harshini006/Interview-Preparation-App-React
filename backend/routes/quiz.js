const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

// Helper to decode HTML entities
const decodeHtml = (html) => {
    return html.replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">");
};

const getLocalQuestions = (topicName) => {
    try {
        const dataPath = path.join(__dirname, '../data/interviewData.json');
        const rawData = fs.readFileSync(dataPath);
        const topics = JSON.parse(rawData);
        const topic = topics.find(t => t.topicName === topicName);
        if (topic && topic.questions) {
            return topic.questions.map(q => ({
                question: q.q,
                options: q.o,
                correctAnswer: q.a
            }));
        }
        return [];
    } catch (err) {
        console.error("Error reading local questions:", err);
        return [];
    }
};

const fetchApiQuestions = async (categoryId) => {
    try {
        const response = await axios.get(`https://opentdb.com/api.php?amount=10&category=${categoryId}&type=multiple`);
        const apiQuestions = response.data.results;

        return apiQuestions.map(q => ({
            question: decodeHtml(q.question),
            // Shuffle options
            options: [...q.incorrect_answers, q.correct_answer].sort(() => 0.5 - Math.random()).map(decodeHtml),
            correctAnswer: decodeHtml(q.correct_answer)
        }));
    } catch (err) {
        console.error("External API Error:", err.message);
        return [{ question: "API Error. Check internet connection.", options: ["OK"], correctAnswer: "OK" }];
    }
}

// Generate Quiz
router.post('/generate', async (req, res) => {
    const { topicName } = req.body;
    let questions = [];

    // API Map
    // 18 = Computers, 19 = Math
    if (topicName === 'CS Trivia (External API)') {
        questions = await fetchApiQuestions(18);
    } else if (topicName === 'Math Aptitude (External API)') {
        questions = await fetchApiQuestions(19);
    } else {
        // Local JSON
        const allQuestions = getLocalQuestions(topicName);
        if (allQuestions.length > 0) {
            // Shuffle and pick 10
            questions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 10);
        }
    }

    // Fallback
    if (!questions || questions.length === 0) {
        questions = [{ question: "No questions found.", options: ["OK"], correctAnswer: "OK" }];
    }

    res.json(questions);
});

// Save Quiz Result
router.post('/save', async (req, res) => {
    try {
        const { userId, topicName, questions, score } = req.body;
        const newQuiz = new Quiz({
            userId,
            topicName,
            questions,
            score
        });
        await newQuiz.save();
        res.json(newQuiz);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get User's Quiz History
router.get('/user/:id', async (req, res) => {
    try {
        const quizzes = await Quiz.find({ userId: req.params.id }).sort({ date: -1 });
        res.json(quizzes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;

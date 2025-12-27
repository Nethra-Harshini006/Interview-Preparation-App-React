const mongoose = require('mongoose');

const learningTopicSchema = new mongoose.Schema({
    topicName: {
        type: String,
        required: true,
        unique: true,
    },
    content: {
        type: String, // You might store HTML or Markdown here for the learning material
        required: true,
    },
});

module.exports = mongoose.model('LearningTopic', learningTopicSchema);

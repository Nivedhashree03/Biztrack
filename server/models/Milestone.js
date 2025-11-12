const mongoose = require('mongoose');

const milestoneSchema = new mongoose.Schema({
  name: String,
  targetAmount: Number,
  savedAmount: { type: Number, default: 0 },
  deadline: Date
});

module.exports = mongoose.model('Milestone', milestoneSchema);

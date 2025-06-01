const mongoose  = require('mongoose');

const timerSchema = new mongoose.Schema({
  elapsed: {
    type: Number,
    default: 0,
  },
  duration: {
    type: Number,
    default: process.env.DURATION || 600,
  },
  state: {
    type: String,
    enum: ['READY', 'RUNNING', 'PAUSED', 'FINISHED'],
    default: 'READY',
  },
})

module.exports = { timerSchema }
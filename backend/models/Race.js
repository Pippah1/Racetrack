const mongoose = require('mongoose');
const { driverSchema } = require('./Driver');
const { timerSchema } = require('./Timer');

const raceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    default: 'PENDING',
  },
  drivers: {
    type: [driverSchema],
    default: [],
  },
  flag: {
    type: String,
    default: '',
  },
  timer: {
    type: timerSchema,
    default: () => ({}),
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('Race', raceSchema);
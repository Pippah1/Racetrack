const  mongoose  = require('mongoose');

const driverSchema = new mongoose.Schema({
  driverName: String,
  carNumber: Number,
  laps: { 
    bestTime: { type: Number, default: null },
    lapcount: { type: Number, default: 0 },
    lapTimes: { type: [Number], default: [] },
    lastTime: { type: Number, default: null },
  }
});

module.exports = driverSchema;
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const { RaceSession, RACE_MODES } = require('./RaceSession');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files from the frontend/public directory
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// Serve the index.html file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/public/index.html'));
});

// Create a RaceSession instance with some sample drivers
const raceSession = new RaceSession('session1', [
  { name: 'Alice', carNumber: 1 },
  { name: 'Bob', carNumber: 2 }
]);

raceSession.on('raceStarted', data => {
  const startTime = new Date(data.startTime).toLocaleTimeString('en-US', { hour12: false });
  console.log('Race Started:', { ...data, startTime });
  io.emit('raceStarted', { ...data, startTime });
});

raceSession.on('raceModeChanged', data => {
  console.log('Race Mode Changed:', data);
  io.emit('raceModeChanged', data);
});

raceSession.on('lapRecorded', data => {
  console.log('Lap Recorded:', data);
  io.emit('lapRecorded', data);
});

raceSession.on('leaderboardUpdated', data => {
  console.log('Leaderboard Updated:', data);
  io.emit('leaderboardUpdated', data);
});

raceSession.on('raceFinished', data => {
  console.log('Race Finished:', data);
  io.emit('raceFinished', data);
});

raceSession.on('lapRecordingDisabled', data => {
  console.log('Lap Recording Disabled:', data);
  io.emit('lapRecordingDisabled', data);
});

// Create a simple HTTP endpoint to start the race
app.get('/start-race', (req, res) => {
  try {
    raceSession.startRace();
    res.send('Race started! Check your console for logs.');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const raceLogic = require('./raceLogic');
const socketHandler = require('./socket');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.json());

socketHandler(io);

app.get('/', (req, res) => {
    res.send('Is working very many!');
});

const port = process.env.PORT || 3000;
const countdownDuration = process.env.NODE_ENV === 'development' ? 60 : 600;

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
    console.log(`Countdown duration is set to ${countdownDuration} seconds`);
});
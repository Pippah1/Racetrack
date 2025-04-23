const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const path = require('path');
const { Server } = require('socket.io');
const { initSocket } = require('./socketio/socketManager'); // <- Import
const raceRoutes = require('./routes/raceRoutes');
const cors = require('cors');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(cors());

app.use(express.json()); // Needed for parsing JSON requests

app.use('/api/races', raceRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// 👇 Initialize socket logic from socketManager
initSocket(io);

const port = process.env.PORT || 5000;
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
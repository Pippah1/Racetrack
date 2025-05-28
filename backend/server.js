const requiredKeys = ['RECEPTIONIST_KEY', 'OBSERVER_KEY', 'SAFETY_KEY'];

for (const key of requiredKeys) {
    if (!process.env[key]) {
        console.error(`Missing environment variable: ${key}`);
        process.exit(1);
    }
}

const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const path = require('path');
const { Server } = require('socket.io');
const { initSocket } = require('./socketio/socketManager');
const raceRoutes = require('./routes/raceRoutes');
const driverRoutes = require('./routes/driverRoutes');
const timerRoutes = require('./routes/timerRoutes');
const authRoutes = require('./routes/authRoutes');
const cors = require('cors');

dotenv.config();

const app = express();
const server = http.createServer(app);


app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PATCH", "DELETE"]
}));

const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST", "PATCH", "DELETE"]
    }
});

app.use(express.json()); // Needed for parsing JSON requests

app.use('/auth', authRoutes);

app.use('/api/races', raceRoutes);

app.use('/api/drivers', driverRoutes);

app.use('/api/timer', timerRoutes)

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

initSocket(io);

const port = process.env.PORT || 5000;
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
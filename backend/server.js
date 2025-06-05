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
const { tunnelmole } = require('tunnelmole');
const { mongoose } = require('mongoose');
const { serverRestartCheck } = require('./services/timerService');

dotenv.config();

const requiredKeys = ['RECEPTIONIST_KEY', 'OBSERVER_KEY', 'SAFETY_KEY'];

for (const key of requiredKeys) {
    if (!process.env[key]) {
        console.error(`Missing environment variable: ${key}`);
        process.exit(1);
    }
}

const app = express();
const server = http.createServer(app);

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(async () => {
    console.log("connected to MongoDB");
    await serverRestartCheck();
})
.catch((err) => console.error("MongoDB connection error:", err));

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

app.use(cors({
    origin: '*',
    methods: ["GET", "POST", "PATCH", "DELETE"]
}));

const io = new Server(server, {
    cors: {
        origin: '*',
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

server.listen(port, async () => {
  const url = await tunnelmole({ port: port });
  console.log(`Server started on http://localhost:${port}`);
  console.log(`Tunnelmole public URL: ${url}`);
});
const express = require('express');
const http = require('http');
const dotenv = require('dotenv');
const path = require('path');
const { Server } = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
})

io.on('connection', (socket) => {
    console.log('a user connected');

    socket.on("disconnect", () => {
        console.log('Client disconnected')
    })
});

const port = process.env.PORT || 5000;
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
})


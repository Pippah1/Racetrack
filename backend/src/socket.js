const raceLogic = require('./raceLogic');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('New client connected');

        socket.on('startRace', () => {
            raceLogic.startRace();
            io.emit('raceStarted');
        });

        socket.on('controlRace', (mode) => {
            raceLogic.controlRace(mode);
            io.emit('raceControlled', mode);
        });

        socket.on('finishRace', () => {
            raceLogic.finishRace();
            io.emit('raceFinished');
        });

        socket.on('recordLapTime', (carNumber) => {
            raceLogic.recordLapTime(carNumber);
            io.emit('lapTimeRecorded', carNumber);
        });

        socket.on('disconnect', () => {
            console.log('Client disconnected');
        });
    });
};
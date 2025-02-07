const { RaceSession } = require('./RaceSession');

module.exports = (io) => {
    const session = new RaceSession('session123', [
        { name: 'Alice', carNumber: 1 },
        { name: 'Bob', carNumber: 2 }
    ]);

    session.on('raceStarted', data => io.emit('raceStarted', data));
    session.on('raceModeChanged', data => io.emit('raceModeChanged', data));
    session.on('lapRecorded', data => io.emit('lapRecorded', data));
    session.on('leaderboardUpdated', data => io.emit('leaderboardUpdated', data));
    session.on('raceFinished', data => io.emit('raceFinished', data));
    session.on('lapRecordingDisabled', data => io.emit('lapRecordingDisabled', data));

    session.startRace();
};
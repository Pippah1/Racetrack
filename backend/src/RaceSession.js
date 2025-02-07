const EventEmitter = require('events');

const RACE_MODES = {
    SAFE: 'Safe',
    HAZARD: 'Hazard',
    DANGER: 'Danger',
    FINISH: 'Finish'
};
class RaceSession extends EventEmitter {
    /**
     * @param {string} sessionId - Unique identifier for this race session.
     * @param {Array<Object>} drivers - List of drivers participating in the session.
     *         Each driver should be an object with at least:
     *           { name: string, carNumber: number, fastestLap: number|null, currentLap: number }
     * @param {number} raceDuration - Race duration in milliseconds (default is 10 minutes).
     */
    constructor(sessionId, drivers = [], raceDuration = 10 * 60 * 1000) {
        super();
        this.sessionId = sessionId;
        this.drivers = drivers.map(driver => ({
            ...driver,
            fastestLap: null,
            currentLap: 0
        }));
        this.raceDuration = raceDuration;
        this.startTime = null;
        this.timer = null;
        this.raceMode = null;
        this.finished = false;
    }
    startRace() {
        if (this.startTime) {
            throw new Error('Race has already started.');
        }
        this.startTime = Date.now();
        this.raceMode = RACE_MODES.SAFE;
        this.emit('raceStarted', { sessionId: this.sessionId, mode: this.raceMode, startTime: this.startTime });
        this.timer = setTimeout(() => {
            this.finishRace();
        }, this.raceDuration);
    }

    /**
     * Changes the current race mode.
     * - Only allows valid modes.
     * - Once the race is finished (mode FINISH), no other mode change is permitted.
     *
     * @param {string} newMode - One of the values in RACE_MODES.
     */
    changeRaceMode(newMode) {
        if (this.finished && newMode !== RACE_MODES.FINISH) {
            return;
        }
        if (!Object.values(RACE_MODES).includes(newMode)) {
            throw new Error(`Invalid race mode: ${newMode}`);
        }
        this.raceMode = newMode;
        this.emit('raceModeChanged', { sessionId: this.sessionId, mode: newMode });
        if (newMode === RACE_MODES.FINISH) {
            this._disableLapRecording();
        }
    }

    /**
     * Records a lap for a given car.
     *
     * @param {number} carNumber - The car's number.
     * @param {number} lapTime - The time (in milliseconds) it took to complete the lap.
     */
    recordLap(carNumber, lapTime) {
        if (this.finished || this.raceMode === RACE_MODES.FINISH) {
            return;
        }
        const driver = this.drivers.find(d => d.carNumber === carNumber);
        if (!driver) {
            throw new Error(`No driver found for car number ${carNumber}`);
        }
        driver.currentLap += 1;
        if (driver.fastestLap === null || lapTime < driver.fastestLap) {
            driver.fastestLap = lapTime;
        }
        this.emit('lapRecorded', {
            sessionId: this.sessionId,
            carNumber,
            lapTime,
            currentLap: driver.currentLap,
            fastestLap: driver.fastestLap
        });
        this._updateLeaderboard();
    }
    _updateLeaderboard() {
        const leaderboard = this.drivers.slice().sort((a, b) => {
            if (a.fastestLap === null && b.fastestLap === null) return 0;
            if (a.fastestLap === null) return 1;
            if (b.fastestLap === null) return -1;
            return a.fastestLap - b.fastestLap;
        });
        this.emit('leaderboardUpdated', { sessionId: this.sessionId, leaderboard });
    }
    finishRace() {
        if (this.finished) {
            return;
        }
        clearTimeout(this.timer);
        this.raceMode = RACE_MODES.FINISH;
        this.finished = true;
        this.emit('raceFinished', { sessionId: this.sessionId, finishedAt: Date.now() });
        // Ensure no further lap recordings occur
        this._disableLapRecording();
        // Do a final leaderboard update
        this._updateLeaderboard();
    }
    _disableLapRecording() {
        this.emit('lapRecordingDisabled', { sessionId: this.sessionId });
    }
}

module.exports = { RaceSession, RACE_MODES };

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files from the frontend/public directory
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// Serve the index.html file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/public/index.html'));
});

// Define the racing path (make sure these coordinates match your track image)
const racingPath = [
  { x: 140, y: 700 }, { x: 200, y: 650 }, { x: 260, y: 620 },
  { x: 320, y: 590 }, { x: 380, y: 550 }, { x: 440, y: 520 },
  { x: 500, y: 490 }, { x: 550, y: 460 }, { x: 600, y: 440 },
  { x: 650, y: 420 }, { x: 700, y: 400 }, { x: 740, y: 380 },
  { x: 780, y: 400 }, { x: 800, y: 450 }, { x: 790, y: 500 },
  { x: 750, y: 550 }, { x: 700, y: 600 }, { x: 650, y: 640 },
  { x: 600, y: 680 }, { x: 550, y: 710 }, { x: 500, y: 740 },
  { x: 450, y: 760 }, { x: 400, y: 770 }, { x: 350, y: 760 },
  { x: 300, y: 740 }, { x: 250, y: 700 }, { x: 200, y: 660 },
  { x: 140, y: 700 }
];

// Use the first point of the racing path as the starting grid reference.
// Also, compute an initial angle so the cars point in the direction of the first segment.
const startSpacing = 30;
const startGridX = racingPath[0].x;
const startGridY = racingPath[0].y;
const startAngle = Math.atan2(racingPath[1].y - racingPath[0].y, racingPath[1].x - racingPath[0].x);

// Define Cars & Race Data on Backend using the computed start positions
let cars = [
  { id: 1, driver: "Alice", x: startGridX, y: startGridY, speed: 0, angle: startAngle, pathIndex: 0, lapCount: 0 },
  { id: 2, driver: "Bob", x: startGridX, y: startGridY + startSpacing, speed: 0, angle: startAngle, pathIndex: 0, lapCount: 0 },
  { id: 3, driver: "Charlie", x: startGridX, y: startGridY + startSpacing * 2, speed: 0, angle: startAngle, pathIndex: 0, lapCount: 0 },
  { id: 4, driver: "David", x: startGridX, y: startGridY + startSpacing * 3, speed: 0, angle: startAngle, pathIndex: 0, lapCount: 0 }
];

let raceStarted = false;
let raceTimer = 0;

io.on('connection', (socket) => {
  console.log('New client connected');

  // Send initial car data to client
  socket.emit("initialize", { cars });

  // Handle Start Race
  socket.on("startRace", () => {
    if (!raceStarted) {
      raceStarted = true;
      raceTimer = 0;

      // Set random speeds for each car (adjust speed range as needed)
      cars.forEach(car => {
        car.speed = Math.random() * (2.00 - 1.00) + 1.00;
      });

      updateRace();
    }
  });

  // Handle Stop Race
  socket.on("stopRace", () => {
    raceStarted = false;
    resetRace();
  });

  socket.on("disconnect", () => {
    console.log('Client disconnected');
  });
});

// Update race logic
function updateRace() {
  if (!raceStarted) return;

  cars.forEach(car => {
    let target = racingPath[car.pathIndex];
    let dx = target.x - car.x;
    let dy = target.y - car.y;
    let angleToTarget = Math.atan2(dy, dx);

    // Smoothly rotate toward the target
    car.angle += (angleToTarget - car.angle) * 0.05;
    // Move the car forward
    car.x += Math.cos(car.angle) * car.speed;
    car.y += Math.sin(car.angle) * car.speed;

    // If close enough to the target, switch to the next point
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      car.pathIndex = (car.pathIndex + 1) % racingPath.length;
    }
  });

  // (Optional) Increment timer based on frame rate
  raceTimer += (1 / 30);
  io.emit("raceUpdate", { cars, raceTimer: Math.floor(raceTimer) });

  setTimeout(updateRace, 1000 / 30); // Run at ~30 FPS
}

// Reset Race: reposition the cars on the starting grid
function resetRace() {
  cars.forEach((car, index) => {
    car.x = startGridX;
    car.y = startGridY + index * startSpacing;
    car.angle = startAngle;
    car.pathIndex = 0;
    car.speed = 0;
    car.lapCount = 0;
  });

  io.emit("raceUpdate", { cars, raceTimer: 0 });
}

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

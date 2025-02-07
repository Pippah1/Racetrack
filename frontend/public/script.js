const canvas = document.getElementById("raceCanvas");
const ctx = canvas.getContext("2d");
const socket = io();

let cars = [];
let raceStarted = false;

// Ensure your canvas has appropriate width/height (or set via HTML)
canvas.width = 800;   // adjust as needed
canvas.height = 800;  // adjust as needed

// Load the track image once
const trackImg = new Image();
trackImg.src = "./img/track.png";
trackImg.onload = () => {
  console.log("Track loaded successfully");
  renderScene();
};
trackImg.onerror = () => {
  console.error("Error loading track image! Check path.");
};

// Render the complete scene (track + cars)
function renderScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(trackImg, 0, 0, canvas.width, canvas.height);

  cars.forEach(car => {
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(car.angle);
    // Draw the car image centered; adjust offsets if needed
    if (car.img.complete) {
      ctx.drawImage(car.img, -10, -5, 20, 10);
    }
    ctx.restore();
  });
}

socket.on("initialize", (data) => {
  // Augment each car with an image object
  cars = data.cars.map(car => ({
    ...car,
    img: new Image()
  }));

  // Assign each car its image
  cars[0].img.src = "./img/blackcar.png";
  cars[1].img.src = "./img/redcar.png";
  cars[2].img.src = "./img/whitecar.png";
  cars[3].img.src = "./img/yellowcar.png";

  // Optionally, wait for the car images to load before rendering:
  let loadedCount = 0;
  cars.forEach(car => {
    car.img.onload = () => {
      loadedCount++;
      if (loadedCount === cars.length) {
        renderScene();
      }
    };
  });
});

socket.on("raceUpdate", (data) => {
  // Instead of replacing the array, update each car’s properties so the image stays intact.
  data.cars.forEach(updatedCar => {
    const car = cars.find(c => c.id === updatedCar.id);
    if (car) {
      car.x = updatedCar.x;
      car.y = updatedCar.y;
      car.angle = updatedCar.angle;
      car.pathIndex = updatedCar.pathIndex;
      car.speed = updatedCar.speed;
      car.lapCount = updatedCar.lapCount;
    }
  });
  document.getElementById("timer").innerText = `Time: ${data.raceTimer}s`;
  renderScene();
});

// Start Race Countdown
function startCountdown(callback) {
  let countdown = 3;
  const countdownText = document.createElement("div");
  countdownText.id = "countdown";
  countdownText.style.position = "absolute";
  countdownText.style.top = "50%";
  countdownText.style.left = "50%";
  countdownText.style.transform = "translate(-50%, -50%)";
  countdownText.style.fontSize = "50px";
  countdownText.style.color = "white";
  countdownText.style.fontWeight = "bold";
  document.body.appendChild(countdownText);

  const countdownInterval = setInterval(() => {
    countdownText.innerText = countdown;
    if (countdown === 0) {
      clearInterval(countdownInterval);
      countdownText.innerText = "GO!";
      setTimeout(() => {
        document.body.removeChild(countdownText);
        callback();
      }, 1000);
    }
    countdown--;
  }, 1000);
}

document.getElementById("startRace").addEventListener("click", () => {
  if (!raceStarted) {
    startCountdown(() => {
      raceStarted = true;
      socket.emit("startRace");
    });
  }
});

document.getElementById("stopRace").addEventListener("click", () => {
  raceStarted = false;
  socket.emit("stopRace");
});

# 🏁 Beachside Racetrack Information System

A real-time, multi-interface web application for managing and displaying race information at Beachside Racetrack. This system supports race control, lap tracking, live leaderboards, and countdowns using Node.js, React, Socket.IO, and MongoDB Atlas.

---

## 📦 Features

- Real-time communication via WebSockets (Socket.IO)
- Multiple roles/interfaces:
  - Receptionist (`/front-desk`)
  - Race Control Official (`/race-control`)
  - Lap Line Observer (`/lap-line-tracker`)
  - Public Displays (`/leader-board`, `/next-race`, `/race-countdown`, `/race-flags`)
- Role-based access with secure access keys
- Persistent data storage via **MongoDB Atlas**
- Accessible over a local network or the internet

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://gitea.kood.tech/rasmusmetsa/racetrack.git
cd beachside-racetrack
```

### 2. Set Up Environment Variables

Create a `.env` file in the `backend` folder:

```env
PORT=5000
ACCESS_KEY_FRONT_DESK=your_front_desk_key
ACCESS_KEY_RACE_CONTROL=your_race_control_key
ACCESS_KEY_LAP_LINE=your_lap_line_key
MONGO_URI=mongodb+srv://Pippah:pippahpass123@racetrack.jowtkj1.mongodb.net/?retryWrites=true&w=majority&appName=Racetrack
```
Create a `.env` file in the `frontend` folder:

REACT_APP_SERVER_URL=localhost_here_or_ngrok_link(can get ngrok server with ngrok http 3000)


### 3. Install Dependencies

#### Backend
```bash
cd backend
npm install
```

#### Frontend
```bash
cd ../frontend
npm install
```

---

## 🧪 Run the App

### Start Backend (Node.js + Socket.IO)
```bash
cd backend
npm start (timer 10 minutes)
npm run dev(timer 1 minute)

```

### Start Frontend (React)
```bash
cd ../frontend
npm start
```

> The frontend will run on [http://localhost:3000](http://localhost:3000)

---

## 🌐 Interfaces

| Role / Display        | Route                | Auth Required? |
|------------------------|----------------------|----------------|
| Receptionist          | `/front-desk`        | ✅ Yes (access key) |
| Race Control Official | `/race-control`      | ✅ Yes (access key) |
| Lap Line Observer     | `/lap-line-tracker`  | ✅ Yes (access key) |
| Leaderboard Display   | `/leader-board`      | ❌ No              |
| Next Race Display     | `/next-race`         | ❌ No              |
| Countdown Display     | `/race-countdown`    | ❌ No              |
| Flags Display         | `/race-flags`        | ❌ No              |

---

## 🔐 Access Control

Employee interfaces require an access key passed as a query parameter:

```
/front-desk?key=your_front_desk_key
```

Access keys are defined in your `.env` file and validated on the backend.

---

## 🧠 Technologies Used

- **Backend:** Node.js, Express, Socket.IO, Mongoose
- **Frontend:** React, Vite, TailwindCSS
- **Database:** MongoDB Atlas
- **Security:** Access key query strings, dotenv
- **Other:** ESLint, Prettier, Git

---
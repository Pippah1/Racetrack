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
cd racetrack
```

### 2. Set Up Environment Variables

Create a `.env` file in the `backend` folder:

```env
PORT=5000
RECEPTIONIST_KEY=your_front_desk_key
OBSERVER_KEY=your_race_control_key
SAFETY_KEY=your_lap_line_key
MONGO_URI=mongodb+srv://Pippah:pippahpass123@racetrack.jowtkj1.mongodb.net/?retryWrites=true&w=majority&appName=Racetrack

```
Create a `.env` file in the `frontend` folder:

```env
REACT_APP_BACKEND_URL=http://localhost:5000
```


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

### Expose to other networks 🌐
```
1. Update Frontend Environment File
Edit frontend/.env and replace the backend URL with the tunnel URL you will get when doing npm start or npm run dev:

REACT_APP_BACKEND_URL=https://ke53vv-ip-46-132-76-240.tunnelmole.net(example)

2. Install ngrok
Download ngrok and follow instructions from https://ngrok.com/download.

3. Start ngrok Tunnel
Run this to expose the frontend:

```bash

ngrok http 3000
ngrok will give you a public URL like:

https://abcd1234.ngrok.io
```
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

---

## 📋 What each interface does

### 🧾 Front Desk

- Create and manage upcoming race sessions.
- Add, remove, or edit sessions and drivers.

### 🎮 Race Control Panel


- Change a race to ongoing and then start race and race timer.
- Change race modes: Safe, Hazard, Danger, Finish.
- End the race session.

### 🏎️ Lap Line Tracker

- Log lap completions as drivers cross the finish line.
- Update leaderboard rankings and lap counts.
- Record and highlight fastest lap per session.

### 🏆 Leaderboard

- Real-time display of race standings.
- Automatically updates with each lap completion.
- Shows lap count, position, and fastest lap.

### 🏍️ Next Race

- When a race is changed to ongoing, shows a message for drivers to proceed to paddock
- Display upcoming race session and registered drivers.

### ⏳ Race Countdown

- Show a live countdown timer for the ongoing race.

### 🏁 Race Flags

- Display the current race mode flag (Safe/Hazard/Danger/Finish) in real-time.

---

## 🔐 Access Control

Employee interfaces require an access key passed as a query parameter:

```
/front-desk?key=your_front_desk_key
```

Access keys are defined in your `.env` file and validated on the backend.

---

## 🧠 Technologies Used

- **Backend:** Node.js 22.12.0, Express 4.21.2, Socket.IO 4.8.1 and Mongoose 8.15.1
- **Frontend:** React 19.0.0
- **Database:** MongoDB Atlas (v6.0+)
- **Security:** Access key query strings, dotenv
---
# Real-Time Chat Application

A full-stack, real-time messaging web application built with **React 19**, **Express 5**, **Socket.IO**, **MongoDB**, **Clerk Auth**, and **ImageKit**. Designed with a modern, customizable workspace UI featuring live presence tracking, media sharing, theme presets, custom wallpapers, and multi-stage Docker deployment.

---

## Live Demo

- **Live URL:** `[Add your deployed Render / Railway / Fly.io URL here]`
- **Repository:** [github.com/princeteli/real_time_chat_app](https://github.com/princeteli/real_time_chat_app)

---

## Project Overview

This project is a production-structured monorepo (`frontend/` + `backend/`) that delivers low-latency, bi-directional 1-on-1 chat. Users authenticate seamlessly through **Clerk** (with webhook-driven user sync into **MongoDB**), exchange text, images, and videos over **WebSockets (`Socket.IO`)** and **ImageKit**, and personalize their chat workspace with selectable HeroUI theme presets, 13 high-resolution wallpapers, and optional keystroke audio feedback.

---

## Key Features

- **Real-Time Messaging & Live Presence:** Instant message delivery and live online/offline user indicators powered by `Socket.IO` (`userSocketMap` & `getOnlineUsers` broadcast).
- **Secure Auth & User Sync:** End-to-end authentication with **Clerk** (`@clerk/react` & `@clerk/express`) plus a raw-body webhook endpoint (`/api/webhooks/clerk`) to keep MongoDB user records synchronized.
- **Media Uploads & Optimization:** Image and video sharing via `Multer` + **ImageKit**, with on-the-fly URL transformations (`tr` query params) for fast client rendering and inline video playback.
- **Customizable Workspace:**
  - Switchable **HeroUI Theme Presets** & Light/Dark mode toggle.
  - **13 Built-in Chat Wallpapers** (`WallpaperPicker`) stored in `public/wallpapers/`.
  - **Tactile Keystroke Sound Effects** (`useKeyboardSound`) with 4 audio variations.
- **Accessible & Responsive UI:** Built with **HeroUI**, **Tailwind CSS v4**, and **react-aria-components**, adapting smoothly between desktop split-pane and mobile conversation views.
- **Single-Container Docker Deployment:** Multi-stage `Dockerfile` that builds the Vite SPA, bundles the ESM Express API, and serves both from one Node 22 runtime image.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router 8, Zustand 5, Tailwind CSS v4, HeroUI, `react-aria-components`, Lucide Icons, `react-hot-toast` |
| **Real-Time** | Socket.IO (`socket.io` & `socket.io-client`) |
| **Backend** | Node.js (ESM), Express 5, Mongoose 9 (MongoDB), Multer, `cron` |
| **Auth & Media** | Clerk (`@clerk/react`, `@clerk/express`), ImageKit (`@imagekit/nodejs`) |
| **DevOps** | Multi-stage Docker (`node:22-bookworm-slim`), ESLint 10 |

---

## Screenshots

> Replace these placeholders with actual captures from your running application (e.g., `1440×900` desktop & `390×844` mobile):

| Authentication Screen | Chat Workspace & Wallpapers |
| :---: | :---: |
| ![Auth Screen](./frontend/public/auth.png) | *Add screenshot: `docs/screenshots/chat-workspace.png`* |

| Theme Presets & Media Sharing | Mobile Responsive View |
| :---: | :---: |
| *Add screenshot: `docs/screenshots/themes-media.png`* | *Add screenshot: `docs/screenshots/mobile-chat.png`* |

---

## Installation & Local Setup

### Prerequisites
- **Node.js** `>= 18.x` (Node 22 recommended)
- **MongoDB** database (local or MongoDB Atlas)
- **Clerk** account (Publishable Key, Secret Key, Webhook Signing Secret)
- **ImageKit** account (Private Key for media uploads)

### 1. Clone the repository
```bash
git clone https://github.com/princeteli/real_time_chat_app.git
cd real_time_chat_app
```

### 2. Setup & Run the Backend
```bash
cd backend
npm install
```
Create `backend/.env` (see [Environment Variables](#environment-variables) below), then optionally seed sample users and start the server:
```bash
# Optional: seed sample users
npm run db:seed

# Start development server (with nodemon)
npm run dev
```
The API and Socket.IO server will start on `http://localhost:3000` (or the `PORT` defined in `backend/.env`).

### 3. Setup & Run the Frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Create `frontend/.env` (see [Environment Variables](#environment-variables) below), then start the Vite dev server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Production Build with Docker (Optional)
From the repository root:
```bash
docker build --build-arg VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key -t real-time-chat-app .
docker run -p 3001:3001 --env-file backend/.env real-time-chat-app
```

---

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=3000
NODE_ENV=development
MONGODB_URL=mongodb+srv://<user>:<password>@cluster.mongodb.net/chat_app
FRONTEND_URL=http://localhost:5173

# Clerk Authentication & Webhooks
CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxx
CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxx
CLERK_WEBHOOK_SIGNING_SECRET=whsec_xxxxxxxxxxxxxxxxx

# ImageKit Media Storage
IMAGEKIT_PRIVATE_KEY=private_xxxxxxxxxxxxxxxxx
```

### Frontend (`frontend/.env`)

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxx

# Optional in production when served from the same host as the Express server
VITE_API_URL=http://localhost:3000/api
```

---

## Project Structure

```text
├── backend/
│   └── src/
│       ├── controllers/    # Auth & message request handlers
│       ├── lib/            # MongoDB, Socket.IO, ImageKit & cron setup
│       ├── middleware/     # Clerk auth guard & Multer upload config
│       ├── models/         # Mongoose User & Message schemas
│       ├── routes/         # /api/auth & /api/messages routes
│       ├── seeds/          # Database user seeding script
│       ├── webhooks/       # Clerk user sync webhook handler
│       └── index.js        # Express + Socket.IO server entry point
├── frontend/
│   ├── public/             # Sounds, wallpapers, logo & auth hero image
│   └── src/
│       ├── components/     # Auth, Chat, ThemePicker, WallpaperPicker UI
│       ├── context/        # ThemeContext & WallpaperContext
│       ├── hooks/          # Keyboard sound, media query & scroll hooks
│       ├── lib/            # Axios instance & ImageKit URL transform helper
│       ├── pages/          # AuthPage & ChatPage
│       └── store/          # Zustand stores (useAuthStore, useChatStore)
├── Dockerfile              # Multi-stage production build
└── README.md
```

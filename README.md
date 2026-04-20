# Sewa — NGO Volunteer Platform

> A modern, role-based web platform connecting NGOs with local volunteers for coordinated relief work across villages.

![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6.22-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-black?style=flat-square)

---

## Table of Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Backend API Reference](#backend-api-reference)
- [Role-Based Access](#role-based-access)
- [Contributing](#contributing)

---

## Overview

**Sewa** (Hindi: *सेवा* — meaning "service") is a full-stack-ready frontend platform built to streamline NGO-volunteer coordination. NGOs can track targeted villages, manage volunteers, and browse field reports. Volunteers can view their assigned tasks, upload photos and documents, and update task statuses in real time.

The frontend is fully wired to a Node.js/Express backend via a clean API service layer and includes AI-powered document Q&A (RAG) over uploaded village reports.

---

## Screenshots

| Login | NGO Dashboard | Volunteer Tasks |
|---|---|---|
| Split-panel auth with role selection | Stats, urgent villages, quick actions | Expandable tasks with status update |

---

## Features

### 🔐 Authentication
- Login and Signup pages with full client-side validation
- Role selection at registration (`ngo` or `volunteer`)
- Session persistence via server-side cookies (`/api/user/me` on mount)
- Role-based redirects after login

### 📊 NGO Dashboard
- Overview stats: active villages, urgency counts, volunteer totals
- High-priority village cards with needs, volunteer count, and urgency badge
- Full village grid with search + urgency/status filters
- Volunteer search with **priority scoring** (top 3 highlighted)
- Browse uploaded files by village
- **AI Document Q&A** — ask questions across all uploaded files or per-file (RAG)

### 🙋 Volunteer Dashboard
- Assigned villages with needs and urgency
- Task list with expand/collapse, status progression (`Pending → In Progress → Completed`)
- File upload (single or multiple) tagged to a village
- Past uploads history loaded from backend

### 📁 File Uploads
- Drag-and-drop upload zone with image previews and filename display
- Calls `POST /api/files/upload` (single) or `POST /api/files/upload-multiple`
- Files are tagged to a village/location

### 🤖 AI / RAG Q&A
- Ask natural language questions over uploaded documents
- Scope to all files (`POST /api/rag/ask`) or a single file (`POST /api/rag/ask-file/:fileId`)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 5 |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| State | React Context + useState/useEffect |
| HTTP | Native `fetch` with cookie credentials |
| Fonts | Playfair Display, DM Sans, DM Mono |

---

## Project Structure

```
src/
├── App.jsx                          # Router setup + role-based route guards
├── index.css                        # Tailwind directives + design tokens
├── main.jsx                         # React entry point
│
├── components/
│   ├── Button.jsx                   # Reusable button (primary/secondary/ghost/danger)
│   ├── Card.jsx                     # Card + StatCard components
│   ├── FileUpload.jsx               # Drag-and-drop file upload with previews
│   ├── Input.jsx                    # Labeled input with error + icon support
│   ├── ProtectedRoute.jsx           # Auth + role guard for routes
│   ├── RagAsk.jsx                   # AI Q&A widget (all-files or per-file)
│   ├── VillageCard.jsx              # Village info card with needs/urgency
│   └── VolunteerSearch.jsx          # Search + filter + top-3 priority results
│
├── layouts/
│   └── DashboardLayout.jsx          # Sidebar + topbar shell (responsive)
│
├── pages/
│   ├── Login.jsx                    # Login page → POST /api/user/login
│   ├── Signup.jsx                   # Signup page → POST /api/user/register
│   ├── ngo/
│   │   ├── NgoDashboard.jsx         # NGO overview with stats + quick links
│   │   ├── NgoVillages.jsx          # Filterable village grid
│   │   ├── NgoVolunteers.jsx        # Volunteer search + RAG panel
│   │   └── NgoUploads.jsx           # File browser by village + per-file RAG
│   └── volunteer/
│       ├── VolunteerDashboard.jsx   # Village assignments + task summary
│       ├── VolunteerTasks.jsx       # Task list with status progression
│       └── VolunteerUploads.jsx     # File upload form + past uploads
│
├── services/
│   ├── api.js                       # All backend API calls (userApi, filesApi, ragApi)
│   └── dummyData.js                 # Mock data for villages, volunteers, tasks
│
└── utils/
    ├── AuthContext.jsx              # Global auth state + login/signup/logout
    └── helpers.js                   # formatDate, getInitials, color maps, etc.
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm v9+
- Your backend server running (see [Backend API Reference](#backend-api-reference))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/sewa-ngo-platform.git
cd sewa-ngo-platform

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env and set VITE_API_URL to your backend address

# 4. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
# URL of your Express/Node.js backend
VITE_API_URL=http://localhost:5000/api
```

> All variables must be prefixed with `VITE_` to be accessible in the browser via `import.meta.env`.

---

## Backend API Reference

The frontend expects the following routes on your backend. All routes use `credentials: 'include'` (cookie-based sessions).

### User Routes — `/api/user`

| Method | Endpoint | Auth | Body | Description |
|--------|----------|------|------|-------------|
| `POST` | `/register` | ❌ | `{ name, email, password, role }` | Register a new user |
| `POST` | `/login` | ❌ | `{ email, password }` | Login and start session |
| `POST` | `/logout` | ✅ | — | End current session |
| `GET` | `/me` | ✅ | — | Get current user profile |

**Expected response shape for `/login` and `/register`:**
```json
{
  "user": {
    "_id": "...",
    "name": "Arjun Mehta",
    "email": "arjun@example.com",
    "role": "volunteer"
  }
}
```

---

### File Routes — `/api/files`

| Method | Endpoint | Auth | Middleware | Description |
|--------|----------|------|------------|-------------|
| `POST` | `/upload` | ✅ | `isVolunteer` | Upload a single file (`multipart/form-data`) |
| `POST` | `/upload-multiple` | ✅ | `isVolunteer` | Upload multiple files |
| `GET` | `/location/:location` | ✅ | — | Get files by village/location name |
| `GET` | `/my-uploads` | ✅ | `isVolunteer` | Get files uploaded by current volunteer |
| `GET` | `/:id` | ✅ | — | Get a single file by ID |

**Upload form fields:**

| Field | Type | Description |
|-------|------|-------------|
| `file` / `files` | `File` | The file(s) to upload |
| `location` | `string` | Village or location name |

**Expected file object shape in responses:**
```json
{
  "_id": "abc123",
  "originalname": "report-march.pdf",
  "mimetype": "application/pdf",
  "location": "Rampur Kalan",
  "url": "https://your-storage.com/files/report-march.pdf",
  "uploadedBy": { "name": "Arjun Mehta" },
  "createdAt": "2024-03-10T08:00:00.000Z"
}
```

---

### RAG Routes — `/api/rag`

| Method | Endpoint | Auth | Body | Description |
|--------|----------|------|------|-------------|
| `POST` | `/ask` | ✅ | `{ question }` | Ask a question across all user files |
| `POST` | `/ask-file/:fileId` | ✅ | `{ question }` | Ask a question scoped to one file |

**Expected response shape:**
```json
{
  "answer": "Based on the uploaded reports, Rampur Kalan needs..."
}
```

---

## Role-Based Access

| Route | Allowed Role |
|-------|-------------|
| `/ngo/*` | `ngo` only |
| `/volunteer/*` | `volunteer` only |

Attempting to access the wrong role's routes redirects automatically to the correct dashboard. Unauthenticated users are always redirected to `/login`.

The `role` field is set at registration and returned by the backend on login — the frontend never assumes a role client-side.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

MIT © 2024 Sewa Platform

---

<p align="center">Built with ❤️ for community-driven relief work</p>

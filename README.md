# Chillify — Web Music Player

> A professional, full-stack music streaming platform built for seamless playback and library management.

[![React](https://img.shields.io/badge/React-frontend-61DAFB?logo=react)](https://react.dev/)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-backend-512BD4?logo=dotnet)](https://dotnet.microsoft.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-database-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![Vite](https://img.shields.io/badge/Vite-build--tool-646CFF?logo=vite)](https://vitejs.dev/)

---

## Table of Contents

- [Overview](#overview)
- [System Requirements](#system-requirements)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running the System](#running-the-system)
- [Features](#features)
- [Accessing the Platform](#accessing-the-platform)
- [Port Reference](#port-reference)
- [Troubleshooting](#troubleshooting)

---

## Overview

Chillify is a production-ready music streaming platform that enables users to browse, stream, and manage their music library with ease. The architecture follows a modern decoupled approach, utilizing an ASP.NET Core REST API for the backend and a React (TypeScript) SPA for the frontend. The system features automatic database provisioning with PostgreSQL, ensuring a smooth setup experience.

---

## System Requirements

| Dependency | Notes |
|---|---|
| Windows 10 / 11 | PowerShell recommended |
| [.NET SDK 9.0+](https://dotnet.microsoft.com/download) | Required for the backend API |
| [Node.js 18+](https://nodejs.org/) | Required for the frontend dashboard |
| [PostgreSQL 15+](https://www.postgresql.org/) | Database server (default port 5432) |
| [VS Code](https://code.visualstudio.com/) | Recommended IDE with C# and ESLint extensions |

---

## Project Structure

```
.
├── source/                         # Core source code
│   ├── backend/                    # .NET Solution Root
│   │   ├── Chillify.sln            # Main solution file
│   │   ├── api/                    # REST API Layer (Port 5088)
│   │   ├── application/            # Business Logic Layer
│   │   └── infrastructure/         # Data Access & External Services
│   └── frontend/                   # React Frontend (Port 5173)
│       ├── src/                    # Component & State logic
│       ├── public/                 # Static assets
│       └── package.json            # Frontend dependencies
├── .gitlab-ci.yml                  # CI/CD Pipeline configuration
└── README.md                       # Project documentation
```

---

## Getting Started

### 1. Clone the Repository

```powershell
git clone <repository-url>
cd chillify-main
```

### 2. Database Configuration

Update the connection string in `source/backend/api/appsettings.json` and `appsettings.Development.json` to match your local PostgreSQL setup:

```json
"ConnectionStrings": {
  "DefaultConnection": "Host=localhost;Port=5432;Database=chillify_db;Username=postgres;Password=your_password"
}
```

> **Note**: The database will be created automatically on the first run of the backend.

### 3. Install Dependencies

Install frontend dependencies:

```powershell
cd source/frontend
npm install
```

Restore backend packages:

```powershell
cd ../backend
dotnet restore
```

---

## Running the System

### Start the Backend API

```powershell
cd source/backend/api
dotnet run
```

### Start the Frontend Dashboard

Open a new terminal:

```powershell
cd source/frontend
npm run dev
```

---

## Features

- **Seamless Streaming**: High-quality audio playback with persistent player state.
- **Library Management**: Browse albums, artists, and playlists.
- **Automatic Migration**: Database schema and seed data are created automatically on first run.
- **Secure Auth**: JWT-based authentication for user accounts.
- **Responsive Design**: Modern UI built with Tailwind CSS, optimized for all screens.

---

## Accessing the Platform

| Interface | URL |
|---|---|
| **Web Dashboard** | `http://localhost:5173` |
| **Backend API** | `http://localhost:5088` |
| **Swagger UI** | `http://localhost:5088/swagger` |
| **Health Check** | `http://localhost:5088/health` |

---

## Port Reference

| Service | Port |
|---|---|
| Frontend (Vite) | `5173` |
| Backend API (HTTP) | `5088` |
| Backend API (HTTPS)| `7014` |
| PostgreSQL | `5432` |

---

## Troubleshooting

| Symptom | Resolution |
|---|---|
| **DB Connection Failed** | Ensure PostgreSQL service is running and credentials in `appsettings.json` are correct. |
| **Missing Dependencies** | Run `npm install` in `frontend` or `dotnet restore` in `backend`. |
| **Audio won't play** | Check if the API server is running; check browser console for CORS or network errors. |
| **Default login fails** | Use seeded account: `teacher@chillify.com` / `String5@1234.` |

---

*Chillify — Your music, your way.*

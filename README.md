# Chillify — Web Music Player

> A full-stack music streaming web application built for seamless playback and library management.

[![React](https://img.shields.io/badge/Frontend-React%20%2B%20TypeScript-61DAFB?logo=react)](https://react.dev/)
[![ASP.NET Core](https://img.shields.io/badge/Backend-ASP.NET%20Core-512BD4?logo=dotnet)](https://dotnet.microsoft.com/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1?logo=postgresql)](https://www.postgresql.org/)

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Default Account](#default-account)
- [Accessing the App](#accessing-the-app)
- [Notes](#notes)

---

## Overview

Chillify is a full-stack music streaming platform that enables users to browse, stream, and manage music from a modern web interface. The system follows a clean separation of concerns — a React-based SPA on the frontend communicates with a RESTful ASP.NET Core backend, backed by a PostgreSQL database that is provisioned automatically on first run.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (TypeScript) + Tailwind CSS |
| Backend | ASP.NET Core |
| Database | PostgreSQL |

---

## Prerequisites

Ensure the following are installed and running on your machine before proceeding:

| Tool | Purpose |
|---|---|
| [Visual Studio Code](https://code.visualstudio.com/) | Recommended IDE |
| [.NET SDK 9.0+](https://dotnet.microsoft.com/download) | Backend runtime |
| [Node.js & npm](https://nodejs.org/) | Frontend tooling |
| [pgAdmin](https://www.pgadmin.org/) | PostgreSQL GUI management |
| PostgreSQL | Database server (must be running on port `5432`) |

---

## Configuration

Before starting the backend, update the database connection string in **both** of the following files:

- `api/appsettings.json`
- `api/appsettings.Development.json`

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=chillify_db;Username=postgres;Password=your_password"
  }
}
```

Replace `your_password` with your local PostgreSQL password.

> **Database provisioning:** The database (`chillify_db`) is created automatically on first startup — no manual migration steps are required.

---

## Running the Application

### 1. Start the Backend

```bash
cd source/backend
dotnet restore
cd api
dotnet run
```

### 2. Start the Frontend

Open a new terminal window:

```bash
cd source/frontend
npm install
npm run dev
```

> Both servers must be running simultaneously for the application to function correctly.

---

## Default Account

A default user account is seeded automatically when the application starts for the first time:

| Field | Value |
|---|---|
| Email | `teacher@chillify.com` |
| Password | `String5@1234.` |

Use this account to explore authentication and core platform features.

---

## Accessing the App

Once both servers are running, open your browser and navigate to:

```
http://localhost:5173
```

---

## Notes

- **PostgreSQL must be running** before starting the backend. Verify the service is active and listening on port `5432`.
- If you encounter startup errors, re-run `dotnet restore` and `npm install` to ensure all dependencies are resolved.
- Song data is fetched from the API at runtime. If tracks do not appear immediately, allow a moment for the API to respond — or restart both the frontend and backend if the issue persists.
- Streaming performance is dependent on your network connection at the time of access.
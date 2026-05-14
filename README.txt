Chillify - Web App Music Player

Overview

Chillify is a full-stack web application that allows users to stream and manage music seamlessly.
The system is designed with a clean architecture, separating frontend and backend for scalability and maintainability.

--------------------------------------------------

Tech Stack

Frontend: React (TypeScript) + Tailwind CSS
Backend: ASP.NET Core
Database: PostgreSQL

--------------------------------------------------

Prerequisites

Make sure you have installed:

- Visual Studio Code
- pgAdmin (for PostgreSQL management)
- .NET SDK 9.0+
- Node.js & npm

--------------------------------------------------

Run Frontend

cd source/frontend
npm install
npm run dev
         
         
--------------------------------------------------

Run Backend

Configure Connection String

Inside:

api/appsettings.json
api/appsettings.Development.json

Update:

{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=chillify_db;Username=postgres;Password=your_password"
  }
}

After running the application, the database will be automatically created with the name specified in the connection string.

--------------------------------------------------

Start Backend Server

cd source/backend
dotnet restore

cd api
dotnet run

--------------------------------------------------

Sample Account

When the application starts, a default account is automatically created:

Email: teacher@chillify.com
Password: String5@1234.

Use this account to test authentication and core features.

--------------------------------------------------

Access Application

Open your browser and go to:

http://localhost:5173/

--------------------------------------------------

Notes

- Ensure PostgreSQL is running before starting the backend.
- Make sure the configured port 5432 is correct for your PostgreSQL instance.
- If any error occurs, try re-running dotnet restore and npm install.
- When accessing the web app, songs are loaded from the API, so loading speed depends on your internet connection at that time. If songs do not appear, please wait a moment or restart both frontend and backend.

==================================================

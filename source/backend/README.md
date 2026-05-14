# Chillify Backend (ASP.NET Core)

## Overview

Chillify is a web-based music player backend built with **ASP.NET Core (.NET 9)** following a layered architecture:

- **API Layer** → Controllers, DTOs, middleware
- **Application Layer** → Business logic, interfaces, design patterns
- **Infrastructure Layer** → Database access, external services

This project is structured for **scalability, maintainability, and clean architecture principles**.

---

## Project Structure

```
backend/
│
├── api/                                # Presentation layer (handles HTTP requests & responses)
│   ├── controllers/                    # API endpoints (request handling, response formatting)
│   ├── DTOs/                           # Data Transfer Objects for request/response models
│   ├── Properties/
│   ├── appsettings.Development.json
│   ├── appsettings.json
│   └── Program.cs			            # Entry point
│
├── application/                        # Application layer (business logic)
│   ├── services/                       # Core business logic implementation
│   ├── interfaces/                     # Abstractions (Service & Repository interfaces)
│   ├── models/                         # Domain models (mapped to database tables)
│   └── patterns/                       # Design patterns (Strategy, Factory, Observer, etc.)
│
├── infrastructure/                     # Infrastructure layer (external systems & persistence)
│   ├── Repositories/                   # Data access layer (implements repository interfaces)
│   ├── Persistence/                    # Database context and configuration (EF Core)
│   ├── Migrations/                     # Database migration files (auto-generated)
│   └── ExternalServices/               # Third-party API integrations
│
├── Chillify.sln                        # Solution file
└── README.md                           # Project documentation
```

---

## Installation Guide

### 1. Prerequisites

- .NET SDK 9.0+
- PostgreSQL (pgAdmin recommended)
- Visual Studio Code

---

### 2. Navigate to backend folder

```bash
cd backend
```

---

### 3. Configure Connection String

Inside:

```
api/appsettings.json
api/appsettings.Development.json
```

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Port=5432;Database=chillify_db;Username=postgres;Password=your_password"
  }
}
```

After running the application, the database will be automatically created with the name specified in the connection string defined in appsettings.json and appsettings.Development.json.

---

### 4. Install Dependencies

```bash
dotnet restore
```

---

### 6. Run Application

```bash
cd api
dotnet run
```

---

## Sample Account

When the application starts, a default account is automatically created:

```
Email: teacher@chillify.com
Password: String5@1234.
```

Use this account to test authentication and core features.

---

## How to Verify

### Health Check

```
http://localhost:5088/health
```

Expected result:

```
Healthy
```

### Swagger UI

```
http://localhost:5088/swagger
```

---

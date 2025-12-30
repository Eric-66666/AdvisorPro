# AdvisorPro ¨C Financial Advisory Management Platform

AdvisorPro is a full-stack financial advisory management system built with **ASP.NET Core Web API (.NET 8)** and **Angular**.

The application simulates an internal platform used by financial advisors to manage **clients, investments, and portfolio summaries** with proper **authentication, authorization, and data isolation**.

## Key Features

### Authentication & Authorization
- JWT authentication with refresh tokens
- Role-based authorization (**Admin / Advisor**)
- Automatic token refresh via Angular HTTP interceptor
- Angular route guards for protected pages

### Client Management
- Advisors can manage **their own clients** (CRUD)
- Admin users can access **all clients**
- Strong data isolation enforced on the server side

### Investment Management
- Manage investments per client
- Support for different asset types (Stock, ETF, Bond, etc.)
- Calculated position value and profit/loss

### Portfolio Summary
- Aggregated portfolio overview per client
- Total value and profit/loss calculation
- Asset allocation breakdown (pie chart)
- Handles edge cases (e.g. zero investments)

### User Management (Admin)
- Admin-only user overview
- Role-based access control

## Tech Stack

**Backend**
- ASP.NET Core Web API (.NET 8)
- Entity Framework Core
- ASP.NET Core Identity
- JWT Authentication + Refresh Tokens
- SQL Server
- Layered architecture inspired by Clean Architecture principles (**Api / Core / Infrastructure**)

**Frontend**
- Angular
- Angular Material
- Reactive Forms
- Route Guards & HTTP Interceptors
- Chart.js (via ng2-charts)

## Project Structure

```text
AdvisorPro
©À©¤©¤ AdvisorPro.Api
©¦   ©À©¤©¤ Controllers
©¦   ©À©¤©¤ Security
©¦   ©À©¤©¤ Seed
©¦   ©À©¤©¤ Program.cs
©¦   ©À©¤©¤ appsettings.example.json
©¦   ©¸©¤©¤ advisorpro-web               // Angular frontend
©À©¤©¤ AdvisorPro.Core
©¦   ©À©¤©¤ Domain
©¦   ©À©¤©¤ DTO
©¦   ©¸©¤©¤ Enums
©¸©¤©¤ AdvisorPro.Infrastructure
    ©À©¤©¤ Data
    ©¸©¤©¤ Migrations
```

## Security Design

- User identity is derived from JWT claims
- All data access is validated against the authenticated user
- Unauthorized access returns 404 to prevent data leakage
- Tokens are short-lived with refresh token renewal

## Configuration & Secrets

This repository does **not** include sensitive information such as real database connection strings or JWT secret keys.

To run the project locally:

1. Copy:
   - `AdvisorPro.Api/appsettings.example.json`  
   to:
   - `AdvisorPro.Api/appsettings.json`

2. Update the following values in `appsettings.json`:
   - `ConnectionStrings:DefaultConnection`
   - `Jwt:Key`

## Getting Started (Development)

### Backend

1. Make sure SQL Server (LocalDB or SQL Server Express) is available
2. Apply Entity Framework Core migrations
3. Start the API

### Frontend

From the Angular project directory:
```bash
cd AdvisorPro.Api/advisorpro-web
npm install
ng serve
```

Then open:
- http://localhost:4200

## Screenshots

### Login
![Login](docs/screenshots/Login.png)

### Clients
![Clients](docs/screenshots/Clients.png)

### Investments
![Investments](docs/screenshots/Investments.png)

### Portfolio
![Portfolio](docs/screenshots/Portfolio.png)

### Users (Admin)
![Users](docs/screenshots/Users.png)

## License

This project is intended for **portfolio demonstration purposes**.
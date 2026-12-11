# TimeFlow Pro – Project & Time Management System

**TimeFlow Pro** is a web-based project and time management application designed to help teams organize projects, manage tasks, track working hours, and monitor project activities through a centralized dashboard.

The application is being developed using modern web technologies, with a focus on practical business workflows, structured data management, and an intuitive user interface.

🚀 **Live Demo:** https://timeflow-pro-tawny.vercel.app/

---

## ✨ Key Features

The following features are currently implemented and available in the application.

### 1. Authentication & Login
- Secure login interface.
- User authentication.
- Protected application access.

### 2. Dashboard
- Centralized dashboard interface.
- Overview of project and task activities.
- Quick access to application modules.

### 3. Project Management
- Create and manage projects.
- View project information.
- Organize project-related activities.

### 4. Task Management
- Create and manage tasks.
- Organize tasks under projects.
- Track task-related information.

### 5. Time Tracking
- Time entry management.
- Track working hours against tasks.
- Maintain time-tracking records.
- Organize recorded time against projects.

### 6. Timesheet Approval
- Timesheet approval workflow foundation.
- Approval status management.
- Approval history.
- Approver information.
- Rejection reason tracking.
- Locked status management.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Frontend & Application Framework |
| React.js | UI Development |
| TypeScript | Type Safety |
| Tailwind CSS | UI Styling |
| Prisma ORM 7.8 | Database Management |
| PostgreSQL | Relational Database |
| Neon | Cloud PostgreSQL Hosting |
| Vercel | Application Deployment |
| Git & GitHub | Version Control |

---

## 📸 Application Screenshots

Screenshots of the implemented application modules will be added here.

| Module | Screenshot |
|---|---|
| Login | Coming Soon |
| Dashboard | Coming Soon |
| Projects | Coming Soon |
| Tasks | Coming Soon |
| Time Tracking | Coming Soon |
| Timesheet Approval | Coming Soon |

---

## 🌐 Live Application

Explore the deployed application:

**https://timeflow-pro-tawny.vercel.app/**

---

## 💻 Run Locally

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Directory

```bash
cd timeflow-pro
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Configure your database connection details:

```env
DATABASE_URL="your_postgresql_connection_string"
DIRECT_URL="your_direct_postgresql_connection_string"
```

Use your own database credentials. Never commit `.env` files or database secrets to GitHub.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Apply Database Migrations

```bash
npx prisma migrate deploy
```

### 7. Start Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

---

## 🚧 Development Status

TimeFlow Pro is an actively developed project.

Core application modules, including authentication, dashboard, project management, task management, and time tracking, are implemented.

Additional modules and workflow enhancements are still under development. Unfinished modules are currently excluded from the application navigation.

---

## 🎯 Project Objective

The objective of TimeFlow Pro is to build a centralized project and workforce management platform that simplifies project organization, task management, employee time tracking, and approval workflows.

The project also demonstrates practical experience in:

- Full-stack web application development.
- React and Next.js application architecture.
- TypeScript-based development.
- Database design and ORM integration.
- Authentication and application workflows.
- Cloud database integration.
- Production deployment using Vercel.

---

## 👨‍💻 Developer

**Developed by:** Bhavik Gohil

- GitHub: https://github.com/BhavikGohil
- LinkedIn: https://www.linkedin.com/in/bhavik-gohil-390b8bb1/

---

⭐ If you find this project interesting, feel free to explore the live application and GitHub repository.

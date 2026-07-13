# Project Management Platform

A full-stack web application for managing projects, teams, and tasks. The platform enables organizations to manage users, assign roles, create projects, assign tasks, and track project progress through role-based dashboards.

---

## Features

### Authentication

* Secure user login using JWT
* Password hashing with bcrypt
* Role-based authorization

### Administrator

* Manage users
* Manage roles
* View all projects
* Manage system access

### Project Manager

* Create, update, and delete projects
* Assign team members
* Create and manage tasks
* Track project progress

### Team Member

* View assigned projects
* View assigned tasks
* Update task status
* View task details

---

## Tech Stack

### Frontend

* Next.js 15
* TypeScript
* Tailwind CSS
* Axios
* React Hook Form
* Zod

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* JWT Authentication
* bcrypt

### Database

* MySQL

---

## Project Structure

```
project-management-platform/

├── frontend/
├── backend/
├── docs/
├── README.md
├── .gitignore
└── .env.example
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/project-management-platform.git
```

### 2. Go to the project folder

```bash
cd project-management-platform
```

### 3. Install frontend dependencies

```bash
cd frontend
npm install
```

### 4. Install backend dependencies

```bash
cd ../backend
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the `backend` folder using the values in `.env.example`.

Example:

```
PORT=5000
DATABASE_URL=mysql://username:password@localhost:3306/project_management
JWT_SECRET=your_secret_key
```

### 6. Run Prisma migration

```bash
npx prisma migrate dev
```

### 7. Start the backend

```bash
npm run dev
```

### 8. Start the frontend

Open a new terminal.

```bash
cd frontend
npm run dev
```

---

## API Endpoints

### Authentication

```
POST /api/auth/login
POST /api/auth/register
```

### Users

```
GET /api/users
POST /api/users
PUT /api/users/:id
DELETE /api/users/:id
```

### Projects

```
GET /api/projects
POST /api/projects
PUT /api/projects/:id
DELETE /api/projects/:id
```

### Tasks

```
GET /api/tasks
POST /api/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id
```

---

## Documentation

The `docs` folder contains:

* Entity Relationship Diagram (ERD)
* Use Case Diagram
* System Architecture Diagram
* API Documentation / Postman Collection
* Feature Completion Report

---

## Future Enhancements

* Email notifications
* Task comments
* File attachments
* Kanban board
* Dashboard analytics
* Calendar view

---

## Author

Developed as part of the **Intern Full Stack Developer Practical Assignment**.

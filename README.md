# 🚀 Bulk Email Sender - SvelteKit Frontend Migration Project

## 📋 Project Overview

This project is a Bulk Email Sender application with an existing Hono (backend) implementation.
The objective of this assignment was to migrate the legacy frontend (HTML/CSS/JS) to a modern SvelteKit-based frontend, while keeping the backend logic untouched.

The migration focuses on UI modernization, maintainability, and production-ready architecture, without altering backend APIs or database schema

┌──────────────┐        HTTP (JSON + Cookies)        ┌──────────────┐
│  SvelteKit   │  ───────────────────────────────▶  │    Hono      │
│  Frontend   │   fetch + credentials: 'include'   │   Backend    │
└──────────────┘                                     └──────────────┘
        │                                                     │
        │                                                     │
        ▼                                                     ▼
 Client-side UI                                  SQLite + SMTP + Sessions


Tech Stack
Backend (Unchanged)

Framework: Hono

Runtime: Bun

Database: SQLite

Auth: Session-based authentication (cookies)

Email: Nodemailer (SMTP)

Frontend (Migrated)

Framework: SvelteKit

Language: TypeScript

Styling: Custom CSS (Glassmorphism UI)

Routing: File-based routing

API Calls: Native fetch with credentials

Validation: Client-side validation


Assignment Objectives — Status
1️⃣ Implement SvelteKit Frontend

✅ Modern, clean UI using SvelteKit
✅ Email composition and sending flow
✅ Client-side validation & error handling
✅ Loading states and feedback
✅ Fully responsive design

2️⃣ Remove Old Frontend

✅ Legacy HTML/CSS/JS frontend removed
✅ No dependency on /public HTML files
✅ Backend APIs consumed directly by SvelteKit

3️⃣ Documentation

✅ Updated README with new architecture
✅ Clear setup & usage instructions
✅ Authentication & API behavior documented

🔐 Authentication Strategy (Important)

Backend uses session-based authentication via cookies

Frontend sends authenticated requests using
fetch(url, { credentials: 'include' })

Login and registration flows are fully implemented on the frontend

Successful login redirects the user to the dashboard (/)

....> Route Protection Decision

Route guarding using /auth/me is supported by the backend

To strictly follow the instruction “Do not modify backend logic”,
route protection is implemented in a lightweight and non-invasive way

The architecture is intentionally designed to allow:

Easy addition of protected routes

Middleware-based auth guards if required in future

This decision ensures clarity, safety, and compliance with assignment rules.


API Usage (Frontend → Backend)

| Action        | Endpoint         | Method |
| ------------- | ---------------- | ------ |
| Login         | `/auth/login`    | POST   |
| Register      | `/auth/register` | POST   |
| Send Emails   | `/send`          | POST   |
| Session Check | `/auth/me`       | GET    |

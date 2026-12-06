# Attendify — Multi-Tenant SaaS HRMS

Attendify is a solo-built, multi-tenant Human Resource Management System (HRMS) built with React, Node.js, Express, and PostgreSQL. It is actively used in production by two companies and client teams for daily attendance tracking, shift rules, leave approvals, incentive workflows, and payroll processing.

## Scale & Architecture Snapshot

- **Production Usage**: Actively used by 2 companies and client operations
- **Database Layer**: 52 PostgreSQL tables across 17 SQL migrations (`backend/migrations/`)
- **Backend API**: 13 Express route modules exposing 181 route handlers + 8 domain calculation/policy services
- **Frontend**: 44 React + Material UI pages segmented into 3 RBAC portals (`SuperAdmin`, `CompanyAdmin`, `Employee`)
- **Automated Tests**: 9 backend test suites covering attendance, regularization, incentives, shift policies, deductions, and payslip duration formatting

## Core Modules

### 1. Attendance & Shift Policy Engine
- Online punch-in / punch-out with configurable office IP / network policy enforcement (`networkPolicy.js`)
- Shift assignment with configurable grace periods, late-arrival thresholds, half-day rules, early-leave evaluation, and overtime computation (`shiftAttendancePolicy.js`, `attendanceCalculationService.js`)
- Attendance regularization approval flow and automated absent marking
- Daily and monthly attendance summaries and day-wise grouped reporting

### 2. Incentive & Performance Management
- Rule-driven incentive engine supporting configurable product slabs and formula rules (`incentive_rules.js`, `financialCalculationService.js`)
- 18% GST gross/net pricing normalization and duplicate pending submission detection
- Hierarchical client analytics (`clientAnalyticsService.js`), employee submission flows, and admin approval/payout tracking

### 3. Payroll, Deductions & Statutory Processing
- Salary structure templates, component assignment, and automated payroll runs (`payrollEngine.js`)
- Configurable deduction engine (`deductionEngine.js`) and statutory compliance calculations (`statutoryService.js`)
- Payroll preview simulator, audit logs, and printable payslips with company seal/signature support

### 4. Leave, Holidays, HR Documents & Multi-Tenant Admin
- Multi-type leave balances, request/approval workflows, and company holiday calendars (`leavePolicyService.js`)
- Auto-filled HR document generation (offer letters, appointment letters, employment agreements)
- Multi-tenant isolation (`auth.middleware.js` + `tenantIsolation`) with JWT auth, bcrypt hashing, audit trails, and Super Admin company/plan management

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Material UI (MUI), React Router, Emotion |
| Backend | Node.js (ESM), Express 4, JWT, bcryptjs, Multer, Nodemailer |
| Database | PostgreSQL (`pg`), SQL migration runner (`backend/src/migrate.js`) |

## API Route Groups

- `/api/health` — Service health probe
- `/api/auth` — Authentication, session lookup, password management
- `/api/superadmin` — Tenant companies, subscription plans, platform analytics
- `/api/employees` — Employee lifecycle, documents, assets, soft delete
- `/api/attendance` — Punch in/out, daily/monthly summaries, regularization, auto-absent
- `/api/leave` — Leave types, balances, applications, approval workflow
- `/api/shifts` — Shift definitions, employee assignments, grace/penalty thresholds
- `/api/payroll` — Salary structures, deduction policies, simulator, payroll runs, payslips
- `/api/incentives` — Rules config, submissions, approvals, performance & client analytics
- `/api/documents` — HR document templates and generation
- `/api/organization` — Departments, designations, company seal/signature & profile
- `/api/network-policies` — Allowed office IP policies for attendance
- `/api/holidays` & `/api/notifications` — Holiday calendars and user notifications

## Local Setup

```bash
# Backend (auto-runs migrations on startup)
cd backend && npm install && cp .env.example .env && npm run dev

# Frontend (root directory)
npm install && cp .env.example .env && npm run dev
```

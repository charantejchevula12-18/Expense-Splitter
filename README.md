# Expense Splitter 

A full-stack web app for splitting shared expenses in IIT-R hostel life—a clean, practical Splitwise made for your room, mess table, trip, or club event. Users can create groups, log expenses with equal, exact amount, or percentage splits, track live balances of who owes whom, and get a Settle-Up plan that minimizes the total number of payments needed.


## Tech Stack
- **Frontend:** React (JavaScript, Vite)
- **Backend:** Node.js, Express
- **Database:** MySQL 8+

## Project Progress
- **Week 1 — Web & Database Basics:** Completed
- **Week 2 — Expense Tracking (Core MVP):** Completed
- **Week 3 — Settle-Up Plan & UI:** In Progress
- **Week 4 — Testing, Stretch & Demo:** Not Started Yet

## 4-Week Roadmap (Learn + Build)
- **Week 1 — Web & Database Basics:** Learn the stack, design the 4 core tables (`users`, `groups`, `expenses`, `splits`), and build basic login/signup + creating a group saved to the database.
- **Week 2 — Expense Tracking (Core MVP):** Build the "Add Expense" form supporting Equal, Exact, and Percentage splits (storing amounts in integer paise to avoid rounding errors), plus group expense history and edit/delete.
- **Week 3 — Settle-Up Plan & UI:** Implement the Settle-Up logic that reduces group debts into the fewest possible transfers, add a "Record Settlement" button, and build a clean, mobile-friendly UI.
- **Week 4 — Testing, Stretch & Demo:** Test with 3–4 friends on real hostel/trip bills, fix edge cases, deploy live, and record a 2-minute demo video. *(Optional stretch: UPI payment links or CSV export.)*

## How to Get Started & Contribute
1. **Fork** this repository to your own GitHub account.
2. Open an **initial Pull Request (PR) against `main`** containing just a `README.md` (with your brief plan/proposed approach—it doesn't need to be final yet).
3. Once your initial PR is submitted, a separate branch named after your **GitHub username** will be created in this repository, and your PR will be redirected to that branch.
4. For all subsequent work, submit PRs targeting **your own branch** (not `main`) with small, clear commits.

## Deliverables
- Deployed web app with user accounts, groups, and equal/exact/percentage splits
- Working Settle-Up flow that minimizes payments and records settlements
- Clean GitHub repository with `README.md`, short project notes (tools used, what broke, what you learned), and a 2-minute demo video

# Expense Splitter

A full-stack web application designed to simplify the management of shared expenses among friends, hostel roommates, and groups travelling together.

The application allows users to create groups, add expenses, divide costs using different splitting methods, track individual balances, and settle outstanding debts with fewer transactions.

## Development Status

| Development Phase | Status |
|---|---|
| Week 1 – Authentication, Database & Group Management | Completed |
| Week 2 – Expense Tracking & Splitting | Completed |
| Week 3 – Balance Calculation & Settle-Up System | In Progress |
| Week 4 – Testing, Deployment & Documentation | Planned |

## Proposed Tech Stack

- **Frontend:** React.js (JavaScript)
- **Backend:** Node.js and Express.js
- **Database:** MySQL
- **Version Control:** Git and GitHub

## Project Structure

```text
Expense-Splitter/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       └── utils/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── tests/
├── database/
│   └── schema.sql
└── README.md
```

# Implemented Features

## Week 1 – Authentication, Database & Group Management

**Status: Completed**

### 1. Database Design
- Designed the core MySQL database schema.
- Created tables for users, expense groups, group members, expenses, expense splits, and settlements.
- Added foreign key constraints and indexes.
- Used BIGINT columns for monetary values to support integer paise storage.

### 2. User Authentication
- Implemented user registration and login.
- Integrated password hashing using bcryptjs.
- Implemented JWT-based authentication.
- Added an endpoint to retrieve the currently authenticated user.

### 3. Group Management
- Implemented group creation.
- Added functionality to view groups.
- Implemented group details retrieval.
- Added functionality to add and remove group members.
- Implemented group membership checks.

### API Endpoints

| Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get authenticated user |
| POST | `/api/groups` | Create a group |
| GET | `/api/groups` | View groups |
| GET | `/api/groups/:id` | Get group details |
| POST | `/api/groups/:id/members` | Add group member |
| DELETE | `/api/groups/:id/members/:userId` | Remove group member |

---

## Week 2 – Expense Tracking & Splitting

**Status: Completed**

### 1. Expense Management
- Implemented expense creation.
- Added functionality to retrieve individual expenses.
- Implemented editing and deletion of expenses.
- Developed group expense history.
- Displayed payer information, expense dates, split types, and individual shares.

### 2. Expense Splitting Methods

Implemented three splitting methods:

- **Equal Split:** Divides the expense equally among selected members.
- **Exact Amount Split:** Allows users to specify the exact amount owed by each member.
- **Percentage Split:** Divides expenses according to specified percentages.

### 3. Monetary Precision & Validation
- Stored all monetary values in integer paise to avoid floating-point errors.
- Stored percentages using basis points (100.00% = 10000).
- Used BigInt for precise monetary calculations.
- Implemented Largest Remainder rounding to ensure individual shares add up to the exact expense amount.
- Rejected amounts and percentages containing more than two decimal places.
- Added strict calendar date validation, including leap-year handling.
- Verified group membership before allowing expense operations.

### API Endpoints

| Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/groups/:id/expenses` | Create an expense |
| GET | `/api/groups/:id/expenses` | View group expense history |
| GET | `/api/expenses/:id` | Retrieve an expense |
| PUT | `/api/expenses/:id` | Edit an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

---

## Week 3 – Balance Calculation & Settle-Up System

**Status: In Progress**

The current development phase focuses on calculating individual balances and simplifying the settlement process between group members.

### Planned and Ongoing Work

1. Implement the balance calculation system to determine how much each member owes or is owed.
2. Develop a greedy Settle-Up algorithm to reduce the number of transactions required.
3. Implement the Record Settlement feature to track completed payments.
4. Add functionality to undo recorded settlements where appropriate.
5. Integrate balance and settlement information into the group interface.
6. Improve validation and handling of settlement-related edge cases.
7. Add tests for balance calculations and settlement operations.

---

## Week 4 – Testing, Deployment & Documentation

**Status: Planned**

- Test the application using realistic hostel and group expense scenarios.
- Handle edge cases involving rounding, unequal splits, and settlements.
- Fix bugs and improve application performance.
- Deploy the application.
- Complete project documentation.
- Prepare a short project demonstration.

---

# Setup & Running Locally

## 1. Database Setup

Run `database/schema.sql` in your MySQL instance:

```sql
SOURCE database/schema.sql;
```

## 2. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm test
npm run dev
```

Update the `.env` file with your database credentials and JWT secret.

Backend runs on:

```text
http://localhost:5000
```

## 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```
npm install
npm start
```
Frontend runs on `http://localhost:3000`.

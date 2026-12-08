# Employee Management System

A full-stack web application built with the **MERN stack** to manage employee records. The application allows users to add, view, update, and delete employee information through a React interface connected to an Express API and MongoDB.

## Features

- Add a new employee
- View the employee directory
- Update existing employee details
- Delete employee records
- Validate required fields and basic input formats
- Prevent duplicate email addresses
- Store employee records in MongoDB Atlas

Each employee record contains:
- Name
- Email
- Designation

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React.js | Builds the frontend user interface |
| Node.js | Runs JavaScript on the backend |
| Express.js | Handles API routes and HTTP requests |
| MongoDB | Stores employee records |
| Mongoose | Defines the employee schema and communicates with MongoDB |
| CSS | Styles the user interface |
| Git & GitHub | Version control and source-code hosting |

## How It Works

1. The user interacts with the React frontend.
2. The frontend sends HTTP requests using the Fetch API.
3. Express.js handles the requests on the Node.js server.
4. Mongoose performs database operations in MongoDB.
5. The backend returns a response, and the frontend updates the displayed employee data.

## API Endpoints

Base URL: `http://localhost:5000/api/employees`

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/employees` | Fetch all employees |
| POST | `/api/employees` | Add a new employee |
| PUT | `/api/employees/:id` | Update an employee by ID |
| DELETE | `/api/employees/:id` | Delete an employee by ID |

## Project Structure

```text
Employee_Management_System/
├── backend/
│   ├── models/
│   │   └── Employee.js
│   ├── routes/
│   │   └── employeeRoutes.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── ...
    └── package.json
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/nishitasamania1212-cell/Employee_Management_System-NISHITA-.git
cd Employee_Management_System-NISHITA-
```

### 2. Configure the backend

Open a terminal in the `backend` folder and install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your own MongoDB connection string. Do not commit your real connection string or other secrets to GitHub.

Start the backend:

```bash
npm run dev
```

The backend connects to MongoDB and runs on port `5000` by default.

### 3. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite in your terminal (usually `http://localhost:5173`).

Make sure the backend is running before using the application.

## Learning Outcomes

This project provided hands-on practice with:
- Building a React user interface
- Managing component state with React hooks
- Creating REST API routes with Express.js
- Sending HTTP requests using the Fetch API
- Connecting a Node.js application to MongoDB with Mongoose
- Implementing CRUD operations and basic validation
- Using Git and GitHub to manage and submit source code

## AI Assistance

AI tools were used as learning support to understand concepts, troubleshoot errors, and improve the implementation. The project was built and tested through hands-on practice.

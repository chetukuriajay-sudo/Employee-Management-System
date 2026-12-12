# EmployEase – Employee Management System

## About the Project

EmployEase is an employee management application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps organizations manage employee information through a simple and attractive dashboard. Users can add, view, update, delete, search, and filter employee records.

## Features

- Add new employee details.
- View all employee records.
- Edit existing employee information.
- Delete employee records.
- Search employees by name or email.
- Filter employees by department.
- View total employee count.
- View the number of departments.
- Display employee details including name, email, phone, department, and salary.
- Store employee information in MongoDB.
- Validate required employee form inputs.
- Responsive and user-friendly dashboard.

## Technologies Used

- **Frontend:** React.js, HTML, CSS, JavaScript, Axios, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Tools:** VS Code, Git, GitHub, Code0

## Installation and Setup

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd employee-management-system
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|:---:|---|---|
| GET | `/api/employees` | View all employees |
| POST | `/api/employees` | Add a new employee |
| PUT | `/api/employees/:id` | Update employee details |
| DELETE | `/api/employees/:id` | Delete an employee |

## Application Architecture

EmployEase uses the MERN stack architecture.

- **Frontend:** React.js displays the dashboard and handles user interactions.
- **Backend:** Node.js and Express.js handle API requests and employee operations.
- **Database:** MongoDB stores employee information.
- **API Communication:** Axios connects the frontend with the backend.

### Data Flow

```text
User
  |
  v
React Frontend
  |
  v
Axios
  |
  v
Express Backend
  |
  v
MongoDB
```

## Application Screenshots

### 1. Dashboard

![Dashboard]
![alt text](frontend/src/screenshots/Edashboard.png)

### 2. Add Employee

![Add Employee]![alt text](frontend/src/screenshots/addEmployee.png)

### 3. Employee Directory

![Employee Directory]![alt text](frontend/src/screenshots/employeedirecrtory.png)

### 4. Search and Filter

![Search and Filter]![alt text](frontend/src/screenshots/searchandfilter.png)

### 5. Edit Employee
![alt text](frontend/src/screenshots/Editemployee.png)

### 6. Delete Employee

![Delete Employee]![alt text](frontend/src/screenshots/Editemployee.png)

## Testing

The EmployEase application was manually tested to verify its main features and functionality.

### Test Cases Performed

- Add a new employee.
- View employee records.
- Edit existing employee details.
- Delete employee records.
- Search employees by name.
- Search employees by email.
- Filter employees by department.
- Verify employee count and department count.
- Validate required employee form inputs.
- Refresh the application and verify saved employee records.

### Testing Result

All the above manual test cases were executed successfully. The application behaved as expected during testing.

## AI-Assisted Development and Testing

Code0 was used as an AI-assisted development tool during the development of EmployEase.

### Activities Performed

**Code Exploration:** Used Code0 to understand the project folder structure, React components, backend APIs, and MongoDB database flow.

**Code Review:** Used Code0 to review application code and identify possible improvements.

**Bug Identification:** Used Code0 to help investigate code issues, including backend route imports and employee operations.

**Test Case Generation:** Used Code0 to prepare manual test cases for employee management features. The test cases were then executed manually.

**Documentation:** Used Code0 to help organize project documentation and explain the application architecture.

### Independent Verification

The suggested improvements were reviewed, and the application features were tested manually to verify their functionality.

## Live Application

- **Live Demo:** Add your deployed frontend URL here.
- **GitHub Repository:** Add your public GitHub repository URL here.
- **Backend API:** Add your deployed backend URL here.

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

## Live Testing

After deployment, test the major application features, including:

- Add employee.
- View employee records.
- Edit employee details.
- Delete employee records.
- Search employees.
- Filter employees by department.
- Verify dashboard statistics.

**Testing Status:** Update this section after completing live testing.

## Author

**Ajay Kumar**

- GitHub:https://github.com/chetukuriajay-sudo

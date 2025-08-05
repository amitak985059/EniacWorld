# Todo App Frontend

A React frontend for the MERN Todo App with Material-UI components and modern design.

## Features

- User authentication (login/register)
- Task management (create, read, update, delete)
- Task rating system
- Task filtering and sorting
- Analytics dashboard with MongoDB aggregation data
- Responsive Material-UI design
- Real-time task updates

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Make sure the backend server is running on `http://localhost:5000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App

## Components

### Authentication
- `Login` - User login form
- `Register` - User registration form
- `AuthContext` - Authentication state management

### Layout
- `Navbar` - Navigation bar with user info and logout

### Tasks
- `TaskList` - Display and manage tasks with filtering/sorting
- `TaskForm` - Create and edit task form

### Analytics
- `Analytics` - Dashboard with statistics and charts

## Technologies Used

- React 18
- Material-UI (MUI)
- React Router DOM
- Axios for API calls
- Day.js for date handling

# MERN Todo App

A full-stack Todo application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring user authentication, task management, and analytics.

## Features

### Backend
- **User Authentication**: JWT-based authentication with password hashing
- **Task Management**: Full CRUD operations for tasks
- **Task Rating**: 1-5 star rating system for tasks
- **MongoDB Aggregation**: Advanced analytics using MongoDB aggregation pipeline
- **RESTful API**: Clean and well-structured API endpoints

### Frontend
- **Modern UI**: Material-UI components with responsive design
- **User Authentication**: Login and registration forms
- **Task Management**: Create, edit, delete, and rate tasks
- **Filtering & Sorting**: Advanced task filtering and sorting options
- **Analytics Dashboard**: Real-time statistics and insights
- **Real-time Updates**: Immediate UI updates after actions

## Project Structure

```
EniacWorld/
├── backend/                 # Node.js/Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Authentication middleware
│   └── server.js           # Main server file
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   └── services/       # API services
│   └── package.json
└── README.md
```

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all tasks (with filtering/sorting)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get single task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/rate` - Rate task (1-5 stars)
- `PATCH /api/tasks/:id/toggle` - Toggle task completion

### Analytics (MongoDB Aggregation)
- `GET /api/analytics/stats` - Task statistics
- `GET /api/analytics/priority-distribution` - Priority breakdown
- `GET /api/analytics/monthly-trends` - Monthly completion trends
- `GET /api/analytics/top-rated` - Top rated tasks
- `GET /api/analytics/overdue` - Overdue tasks

## MongoDB Aggregation Examples

The backend includes several MongoDB aggregation pipelines for analytics:

1. **Task Statistics**: Calculates total, completed, pending tasks, completion rate, and average rating
2. **Priority Distribution**: Groups tasks by priority with completion counts
3. **Monthly Trends**: Analyzes task creation and completion by month
4. **Top Rated Tasks**: Finds highest-rated tasks with sorting
5. **Overdue Tasks**: Identifies tasks past due date with days overdue calculation

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - JavaScript library for building user interfaces
- **Material-UI (MUI)** - React component library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **Day.js** - Date manipulation library

## Features in Detail

### User Authentication
- Secure password hashing with bcrypt
- JWT token-based sessions
- Protected routes and middleware
- User registration and login forms

### Task Management
- Create tasks with title, description, priority, due date, and tags
- Edit existing tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Rate tasks on a 1-5 star scale
- Filter tasks by completion status and priority
- Sort tasks by various criteria
- Search tasks by title and description

### Analytics Dashboard
- Real-time task statistics
- Completion rate visualization
- Priority distribution charts
- Top-rated tasks display
- Overdue tasks tracking
- Monthly trends analysis

## Development

### Backend Development
```bash
cd backend
npm run dev  # Starts with nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start    # Starts React development server
```

## Deployment

### Backend Deployment
1. Set up environment variables for production
2. Use a process manager like PM2
3. Set up MongoDB Atlas or production MongoDB instance

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Configure environment variables for production API endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE). 
# Todo App Backend

A Node.js/Express backend for the MERN Todo App with user authentication and task management.

## Features

- User registration and login with JWT authentication
- Password hashing with bcrypt
- Task CRUD operations
- Task rating system
- MongoDB aggregation for analytics
- RESTful API design

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/todo-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

3. Start MongoDB locally or use MongoDB Atlas

4. Run the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get single task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/rate` - Rate task
- `PATCH /api/tasks/:id/toggle` - Toggle task completion

### Analytics
- `GET /api/analytics/stats` - Get task statistics
- `GET /api/analytics/priority-distribution` - Get priority distribution
- `GET /api/analytics/monthly-trends` - Get monthly trends
- `GET /api/analytics/top-rated` - Get top rated tasks
- `GET /api/analytics/overdue` - Get overdue tasks 
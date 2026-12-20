Student Task Manager

A full-stack MERN application that helps students organize and manage assignments, exams, and projects using a simple three-column task board: To Do → In Progress → Done.

1. Project Overview

Students often manage multiple subjects, assignments, and deadlines. Keeping track of academic activities can become difficult.

Student Task Manager provides a simple platform where students can create, organize, update, and track their academic tasks in one place.

Each registered user gets a private task board to manage their own tasks securely.

2. Features

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Startup session verification using the "/api/auth/me" endpoint.
- Protected routes for authenticated users.
- Each user can access only their own tasks.
- Create, edit, and delete tasks.
- Add task title, subject, description, priority, and due date.
- Manage tasks through three statuses: To Do, In Progress, and Done.
- Search tasks by title.
- Filter tasks by priority.
- Filter tasks by status.
- Highlight overdue tasks in red.
- Display overdue duration in days.
- Display task counts on the dashboard.
- Frontend and backend validation.
- Loading, empty, and error states.

3. Technologies Used

Layer| Technology
Frontend| React 18, HTML, CSS, JavaScript
Build Tool| Vite
Routing| React Router
API Communication| Axios
Backend| Node.js, Express.js
Database| MongoDB
ODM| Mongoose
Authentication| JWT
Password Security| bcryptjs
Validation| express-validator
Testing| Jest, Supertest
AI Development Tool| Code0 VS Code Extension

4. Project Structure

student-task-manager/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   └── .env.example
│
├── screenshots/
│   ├── login.png
│   ├── board.png
│   ├── form-error.png
│   └── MongoDB.png
│
└── README.md

5. Application Architecture

The application follows a client-server architecture.

Request Flow:

React Component → Axios → Express Route → Middleware and Validation → Controller → Mongoose → MongoDB.

Authentication Flow

1. A user registers or logs in.
2. The backend validates the credentials.
3. Passwords are hashed using bcrypt.
4. The backend generates a JWT token.
5. The frontend stores the authentication session.
6. On application startup, the frontend verifies the saved session using "/api/auth/me".
7. Invalid sessions are cleared.

Task Management Flow

1. The user creates or updates a task.
2. React sends the request through Axios.
3. Express receives the request.
4. Authentication middleware verifies the JWT.
5. The controller processes the task operation.
6. Mongoose interacts with MongoDB.
7. The backend returns a response.
8. React updates the task board.

6. Database Models

User Model

- Name
- Email
- Password
- Timestamps

Task Model

- Title
- Description
- Subject
- Status
- Priority
- Due date
- User reference
- Timestamps

Task Status:

- "todo"
- "in-progress"
- "done"

Task Priority:

- "low"
- "medium"
- "high"

Each task is associated with a user. Backend queries restrict task access to the authenticated user.

7. API Endpoints

Authentication APIs

Method| Endpoint| Description
POST| "/api/auth/register"| Register a new user
POST| "/api/auth/login"| Login user
GET| "/api/auth/me"| Verify current user

Task APIs

Method| Endpoint| Description
GET| "/api/tasks"| Get tasks
POST| "/api/tasks"| Create a task
PUT| "/api/tasks/:id"| Update a task
DELETE| "/api/tasks/:id"| Delete a task

The task listing API supports:

- "search" – Search tasks by title.
- "priority" – Filter tasks by priority.
- "status" – Filter tasks by status.

Example:

/api/tasks?status=todo&priority=high

8. Installation and Setup

Prerequisites

- Node.js 18 or later.
- MongoDB local installation or MongoDB Atlas.
- Git.
- Visual Studio Code.

Step 1: Clone Repository

git clone https://github.com/spandanasiri1234/git-hub.git
cd git-hub

Step 2: Install Backend Dependencies

cd server
npm install

Create a ".env" file using ".env.example" and configure your own database connection and JWT secret.

Example configuration:

PORT=5000
MONGO_URI=your_mongodb_connection_string
MONGO_URI_TEST=your_test_database_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173

Never upload your actual ".env" file or secrets to GitHub.

Step 3: Start Backend

npm run dev

Step 4: Install Frontend Dependencies

Open another terminal:

cd client
npm install

Step 5: Start Frontend

npm run dev

Open the local URL displayed in the terminal, normally:

"http://localhost:5173"

Register an account and start managing your academic tasks.

9. Application Screenshots

The following screenshots demonstrate the main features of the application.

Register / Login Page

"Register and Login" (screenshots/login.png)

Student Task Board

"Task Board" (screenshots/board.png)

Add Task Form with Validation Error

"Add Task Form Validation" (screenshots/form-error.png)

MongoDB Database

"MongoDB Database" (screenshots/MongoDB.png)

10. Code0 AI Development Experience

I used the Code0 VS Code Extension as an AI development assistant during the development of this project.

Code0 helped me understand the existing project structure, analyze the application, implement improvements, and identify potential issues.

Code0 Usage: Specific Tasks

#| Task| How Code0 helped| What I verified myself| Outcome
1| Project Analysis| Analyzed the React frontend, Express backend, MongoDB connection, API routes, and project structure.| Reviewed the folder structure and understood the data flow between frontend and backend.| Understood the existing application architecture.
2| Authentication Verification| Helped implement startup session verification using the existing "/api/auth/me" endpoint.| Reviewed the AuthContext changes and checked how valid and invalid sessions are handled.| Improved login session handling.
3| Task Status Filtering| Helped add status filtering to the task board using the existing backend filter support.| Checked the status options and verified that search and priority filters remain available.| Made tasks easier to find by status.
4| Protected Route Handling| Helped update authentication loading behavior in ProtectedRoute.| Reviewed the route logic to ensure the application waits for session verification.| Improved protected page navigation.
5| Build and Testing| Helped identify implementation issues and run verification commands.| Reviewed the frontend build and backend test results.| Checked the implementation for errors and regressions.

Independent Understanding

I reviewed the generated code and focused on understanding:

- React components and API communication.
- JWT authentication.
- Startup session verification.
- Protected route handling.
- Task status filtering.
- MongoDB data storage and retrieval.

I also reviewed the implementation and checked the application behavior independently.

11. Testing and Verification

Frontend Build

cd client
npm run build

Backend Tests

cd server
npm test -- --runInBand

Manual Testing Checklist

- [ ] User registration.
- [ ] Login with valid credentials.
- [ ] Invalid login error handling.
- [ ] Session verification after application reload.
- [ ] Invalid session handling.
- [ ] Protected route access.
- [ ] Create, edit, and delete tasks.
- [ ] Search tasks.
- [ ] Priority filtering.
- [ ] Status filtering.
- [ ] Existing functionality after updates.

Test Results: Add the actual frontend build and backend test results after running the commands.

12. Known Limitations

- Drag-and-drop task movement is not implemented.
- Pagination is not implemented.
- Password reset functionality is not available.
- Email verification is not implemented.
- JWT tokens are stored in localStorage; httpOnly cookies would provide stronger protection against token theft through XSS.
- Dashboard counts may reflect the currently filtered task list.
- Automated frontend tests are not currently included.

13. Future Improvements

- Implement drag-and-drop task management.
- Add pagination for large task lists.
- Add password reset and email verification.
- Improve frontend automated testing.
- Add task reminders and notifications.
- Improve authentication security.

14. Conclusion

Student Task Manager provides a simple and organized way for students to manage their academic activities.

Developing this project helped me improve my understanding of full-stack development, React, Node.js, Express.js, MongoDB, REST APIs, authentication, and software testing.

Using Code0 as an AI development assistant also helped me analyze an existing codebase and implement improvements while reviewing the generated changes.
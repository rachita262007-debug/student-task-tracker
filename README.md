
# Student Task Tracker

A MERN stack web application that helps students organise their academic tasks, manage deadlines, and track their progress.

## Features

- Add tasks with a title, subject, due date, and priority.
- View all saved tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- View total, pending, and completed task counts.
- Store tasks in MongoDB so they remain available after refreshing the page.
- Validate task inputs and handle API errors.

## Technology Stack

**Frontend**
- React.js
- CSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

## Project Structure

```text
StudentTaskTracker/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rachita262007-debug/student-task-tracker.git
cd student-task-tracker
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB Atlas connection string.

### 3. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Retrieve all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Testing

The application was tested manually for:

- Creating tasks.
- Editing task details.
- Deleting tasks.
- Changing task completion status.
- Checking data persistence after refreshing the browser.
- Running frontend ESLint checks.

## AI-Assisted Development

Code0 was used during development as an AI-assisted coding tool.

Development activities, AI assistance, independent verification, and outcomes are documented based on the actual development process.

## Limitations

- The application does not currently include user authentication.
- Tasks are not separated into individual student accounts.
- The application currently uses a local development API URL.
- Automated backend tests have not yet been implemented.

## Future Improvements

- User authentication and individual task lists.
- Task filtering and searching.
- Notifications for upcoming deadlines.
- Automated backend testing.

## Author

Developed as a MERN stack technical assessment project.

## Screenshots

### 1. Dashboard
![Dashboard](screenshots/01-dashboard.png)

### 2. Add Task
![Add Task](screenshots/02-add-task.png)

### 3. Task Status
![Task Status](screenshots/03-task-status.png)

### 4. Edit Task
![Edit Task](screenshots/04-edit-task.png)

### 5. Updated Tasks
![Updated Tasks](screenshots/05-updated-tasks.png)

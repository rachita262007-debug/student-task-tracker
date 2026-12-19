
# Student Task Tracker

A MERN stack web application that helps students organise their academic tasks, manage deadlines, and track their progress.

## Live Demo

- **Frontend:** https://student-task-tracker-sigma.vercel.app/
- **Backend API:** https://student-task-tracker-api-xjj8.onrender.com
- **GitHub:** https://github.com/rachita262007-debug/student-task-tracker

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

## AI Development Experience (Code0)

Code0 was used as an AI development assistant during the early planning and development stages of this project. I reviewed its suggestions, checked the generated code, and tested the application during development.

### Examples of Code0 Assistance

**1. Understanding the Existing React Application**
- **Task:** Understand the original Vite React `App.jsx` structure.
- **Code0 assistance:** Explained the imports, React component, `useState`, JSX structure, and click handler.
- **Independent verification:** Reviewed the explanation against the existing source code.
- **Outcome:** Improved my understanding of the starter React application. No files were modified during this activity.

**2. Planning the Application Architecture**
- **Task:** Plan a beginner-friendly structure for the Student Task Tracker.
- **Code0 assistance:** Suggested component responsibilities, task data structure, and how React components could communicate using props.
- **Independent verification:** Reviewed the proposed structure and checked that the task data model would support the planned features and future backend integration.
- **Outcome:** Established a phased development plan before implementation. No files were modified during this planning activity.

**3. Implementing the Initial Task Data Model**
- **Task:** Replace the default counter screen with an initial student task list.
- **Code0 assistance:** Inspected the project and modified `client/src/App.jsx` to introduce task state using `useState`, add three sample tasks, and display them in a read-only list.
- **Independent verification:** Reviewed the generated code and checked that it followed the requested task structure. The application was subsequently developed further and its final features were manually tested.
- **Outcome:** Created the initial task-list foundation for the project.

### Independent Testing and Verification

The final application was manually tested in the browser. The following features were checked:

- Adding a task
- Editing a task
- Deleting a task
- Marking tasks as completed or pending
- Data persistence after refreshing the application

Code0 assisted with selected development activities; it did not independently build the entire MERN application. Backend integration, further development, debugging, and final testing were handled separately.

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

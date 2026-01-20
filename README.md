# Employee Task Manager & Recreation Zone

A full-stack web application that combines professional task management with an interactive recreation zone, designed to boost productivity while fostering team engagement. Features secure authentication, modern UI components, and real-time data integration.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Installation & Setup](#️-installation--setup)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Component Documentation](#-component-documentation)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Usage Guide](#-usage-guide)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Contributing](#-contributing)
- [License](#-license)
- [Links](#-links)

## 🌟 Features

### Task Management
- **CRUD Operations**: Add, view, update, and delete tasks with ease
- **Task Details**: Comprehensive task information including title, description, due date, and priority levels
- **Organized Dashboard**: Intuitive interface for efficient task tracking and management
- **Real-time Updates**: Seamless data synchronization across sessions
- **Task Filtering**: View tasks by status, priority, or due date
- **Task Persistence**: All tasks securely stored in MongoDB

### Authentication & Security
- **Firebase Authentication**: Secure email/password authentication system
- **Protected Routes**: Access control ensuring only authenticated users can view dashboard and games
- **Session Management**: Persistent login state with secure logout functionality
- **User Authorization**: Role-based access to user-specific data
- **Secure Data Storage**: Encrypted credentials and sensitive information

### Recreation Zone
- **Tic Tac Toe Game**: Fully implemented interactive game for team breaks
- **Hangman Game**: Word guessing game with scoring system
- **Win Tracking**: User-specific game statistics stored in Firestore
- **Leaderboard Support**: Track wins and losses across multiple games
- **Expandable Gaming**: Modular structure for adding new games
- **Team Engagement**: Designed to promote workplace wellness and team bonding
- **Game Statistics**: Track individual player performance and achievements

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern component-based UI development
- **React Router DOM 7** - Client-side routing and navigation
- **React Bootstrap** - Professional UI component library
- **Bootstrap 5** - Responsive design framework
- **Firebase 12** - Authentication and Firestore integration
- **GraphQL Request** - Efficient API queries
- **Vite** - Next-generation frontend build tool
- **ESLint** - Code quality and linting

### Backend
- **Node.js & Express** - Robust server-side framework
- **GraphQL** - Flexible API layer for efficient data fetching
- **MongoDB + Mongoose** - NoSQL database with object modeling
- **dotenv** - Secure environment variable management
- **CORS** - Cross-origin resource sharing configuration
- **Port**: 5000 (default)

### Databases
- **MongoDB** - Task storage and business data
- **Firebase Firestore** - User authentication and recreation statistics

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager
- MongoDB database (local or Atlas)
- Firebase project with:
  - Authentication enabled (Email/Password provider)
  - Firestore database created
  - Web app registered

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Swedha-P/TaskFlow-Group-project-Sem3.git
cd Task-Manager-Recreation-App
```

### 2️⃣ Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Install dependencies:
```bash
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskdb
NODE_ENV=development
```

**MongoDB Connection String Format:**
- Local: `mongodb://localhost:27017/taskdb`
- MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/taskdb`

Start the backend server:
```bash
npm start
```

Expected output:
```
Server running on port 5000
MongoDB connected successfully
```

### 3️⃣ Frontend Setup

Navigate to the frontend directory from project root:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Create `firebaseConfig.js` in the `src/` directory with your Firebase credentials:
```javascript
// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Your Firebase config object
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

**Getting Firebase Credentials:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Navigate to Project Settings → Your apps → Web
4. Copy the configuration object
5. Paste into `firebaseConfig.js`

Start the frontend development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (Vite default port)

## 🏗️ Project Architecture

### Architecture Overview

```
┌─────────────────────────────────────────┐
│         Frontend (React + Vite)         │
│  ┌──────────────────────────────────┐   │
│  │   Components & Pages             │   │
│  │   - Dashboard, Tasks, Games      │   │
│  └────────────┬─────────────────────┘   │
│               │                          │
│  ┌────────────┴──────────────────────┐  │
│  │   Contexts & State Management    │  │
│  │   - AuthContext, GameStatsContext │  │
│  └────────────┬─────────────────────┘   │
│               │                          │
└───────────────┼──────────────────────────┘
                │
      ┌─────────┼─────────┐
      │                   │
      ▼                   ▼
┌──────────────┐   ┌──────────────────┐
│   Firebase   │   │  GraphQL Backend │
│   (Auth &    │   │   (Tasks API)    │
│   Firestore) │   │   (MongoDB)      │
└──────────────┘   └──────────────────┘
```

### Data Flow

1. **User Authentication**
   - Firebase handles sign-up/login
   - JWT tokens manage session
   - AuthContext provides auth state to app

2. **Task Management**
   - React components dispatch actions via context
   - GraphQL queries/mutations to Express backend
   - MongoDB stores task data
   - Real-time updates in dashboard

3. **Recreation Zone**
   - Game components manage local game state
   - Results submitted to Firestore
   - RecreationStatsContext tracks user stats
   - Leaderboard pulls from Firestore collection

## 📁 Project Structure

```
Task-Manager-Recreation-App/
├── README.md                          # Project documentation
├── backend/                           # Express + GraphQL backend
│   ├── server.js                      # Express server entry point
│   ├── package.json                   # Backend dependencies
│   ├── .env                           # Environment variables
│   └── cd/                            # Optional backend modules
│
├── frontend/                          # React + Vite frontend
│   ├── index.html                     # HTML entry point
│   ├── vite.config.js                 # Vite configuration
│   ├── eslint.config.js               # ESLint configuration
│   ├── package.json                   # Frontend dependencies
│   │
│   ├── public/                        # Static assets
│   │
│   └── src/
│       ├── main.jsx                   # React entry point
│       ├── App.jsx                    # Root component
│       ├── App.css                    # Global styles
│       ├── firebaseConfig.js          # Firebase initialization
│       │
│       ├── components/
│       │   ├── Dashboard.jsx          # Main dashboard wrapper
│       │   ├── DashboardHome.jsx      # Dashboard home view
│       │   ├── GetStarted.jsx         # Onboarding component
│       │   ├── Recreation.jsx         # Recreation zone main
│       │   ├── Tasks.jsx              # Tasks management page
│       │   ├── TaskList.jsx           # Tasks list component
│       │   ├── TaskItem.jsx           # Individual task item
│       │   │
│       │   ├── auth/
│       │   │   ├── Login.jsx          # Login page
│       │   │   ├── Signup.jsx         # Registration page
│       │   │   └── PrivateRoute.jsx   # Route protection wrapper
│       │   │
│       │   ├── layout/
│       │   │   └── Navbar.jsx         # Navigation bar component
│       │   │
│       │   └── recreation/
│       │       ├── GameCard.jsx       # Game card display
│       │       ├── GameModel.jsx      # Game modal component
│       │       ├── GamesGrid.jsx      # Games grid layout
│       │       ├── Hangman.jsx        # Hangman game logic
│       │       └── TicTacToe.jsx      # Tic Tac Toe game logic
│       │
│       └── contexts/
│           ├── AuthContext.jsx        # Authentication context
│           └── RecreationStatsContext.jsx # Game stats context
```

## 🧩 Component Documentation

### Authentication Components

#### `Login.jsx`
- **Purpose**: User login interface
- **Features**: Email/password input, error handling, signup link
- **State**: Email, password, loading, error states
- **Dependencies**: Firebase Auth, AuthContext

#### `Signup.jsx`
- **Purpose**: User registration interface
- **Features**: Email/password input, validation, terms acceptance
- **State**: Form data, loading, error states
- **Dependencies**: Firebase Auth, AuthContext

#### `PrivateRoute.jsx`
- **Purpose**: Route protection wrapper
- **Features**: Redirects unauthenticated users to login
- **Logic**: Checks AuthContext for authenticated user

### Task Management Components

#### `Dashboard.jsx`
- **Purpose**: Main dashboard container
- **Features**: Navigation, layout structure
- **Renders**: DashboardHome or Tasks based on route

#### `Tasks.jsx`
- **Purpose**: Task management page
- **Features**: Create task form, display tasks
- **State**: Tasks array, form data, filters
- **Dependencies**: TaskList, TaskItem

#### `TaskList.jsx`
- **Purpose**: Display multiple tasks
- **Props**: `tasks` array, filter criteria
- **Renders**: Multiple TaskItem components

#### `TaskItem.jsx`
- **Purpose**: Individual task card/row
- **Features**: Edit, delete, mark complete
- **Props**: `task` object, handlers
- **State**: Edit mode toggle

### Recreation Zone Components

#### `Recreation.jsx`
- **Purpose**: Recreation zone main page
- **Features**: Game selection, stats display
- **Renders**: GamesGrid component

#### `GamesGrid.jsx`
- **Purpose**: Grid layout for available games
- **Renders**: Multiple GameCard components
- **Data**: Games list with metadata

#### `GameCard.jsx`
- **Purpose**: Individual game card
- **Features**: Game preview, play button
- **Props**: Game metadata
- **Event**: Opens GameModel on play click

#### `GameModel.jsx`
- **Purpose**: Modal wrapper for game components
- **Features**: Modal display, game component rendering
- **Props**: Game type, onClose handler

#### `TicTacToe.jsx`
- **Purpose**: Tic Tac Toe game implementation
- **Features**: Full game logic, win detection
- **State**: Board state, current player, game status
- **Events**: Updates Firestore on win

#### `Hangman.jsx`
- **Purpose**: Hangman word guessing game
- **Features**: Word selection, letter guessing, win/lose logic
- **State**: Word, guessed letters, attempts remaining
- **Events**: Submits score to Firestore

### Layout Components

#### `Navbar.jsx`
- **Purpose**: Navigation bar
- **Features**: Links to sections, user menu, logout
- **Props**: User information
- **Dependencies**: React Router, AuthContext

### Context Components

#### `AuthContext.jsx`
- **Purpose**: Manages authentication state globally
- **Exports**: `useAuth()` hook
- **State**: Current user, loading, error
- **Methods**: Login, logout, signup
- **Provider**: Wraps entire application

#### `RecreationStatsContext.jsx`
- **Purpose**: Manages user recreation statistics
- **Exports**: `useRecreationStats()` hook
- **State**: User stats, leaderboard data
- **Methods**: Update stats, fetch leaderboard
- **Provider**: Wraps recreation section

## 🔌 API Documentation

### GraphQL Endpoints

#### Backend URL
```
http://localhost:5000/graphql
```

### Task Queries

#### `getTasks(userId)`
Retrieve all tasks for a user
```graphql
query {
  getTasks(userId: "user123") {
    id
    title
    description
    dueDate
    priority
    status
    createdAt
  }
}
```

#### `getTask(id)`
Retrieve a single task by ID
```graphql
query {
  getTask(id: "task123") {
    id
    title
    description
    dueDate
    priority
    status
  }
}
```

### Task Mutations

#### `createTask`
Create a new task
```graphql
mutation {
  createTask(input: {
    title: "New Task"
    description: "Task description"
    dueDate: "2025-12-31"
    priority: "HIGH"
  }) {
    id
    title
    status
  }
}
```

#### `updateTask`
Update an existing task
```graphql
mutation {
  updateTask(id: "task123", input: {
    title: "Updated Title"
    status: "COMPLETED"
  }) {
    id
    title
    status
  }
}
```

#### `deleteTask`
Delete a task
```graphql
mutation {
  deleteTask(id: "task123") {
    success
    message
  }
}
```

### Firestore Collections

#### Users Collection
```
/users/{userId}
├── email: string
├── name: string
├── createdAt: timestamp
└── preferences: object
```

#### Game Stats Collection
```
/gameStats/{userId}
├── tictactoe_wins: number
├── tictactoe_losses: number
├── hangman_wins: number
├── hangman_losses: number
└── lastUpdated: timestamp
```

## 🗄️ Database Schema

### MongoDB - Tasks Collection

```javascript
{
  _id: ObjectId,
  userId: String,
  title: String,
  description: String,
  dueDate: Date,
  priority: String, // "LOW", "MEDIUM", "HIGH"
  status: String, // "TODO", "IN_PROGRESS", "COMPLETED"
  createdAt: Date,
  updatedAt: Date,
  tags: [String],
  assignedTo: String,
  completedAt: Date
}
```

### Firestore - Game Statistics

```json
{
  "tictactoe_wins": 5,
  "tictactoe_losses": 2,
  "hangman_wins": 8,
  "hangman_losses": 1,
  "totalGamesPlayed": 16,
  "lastUpdated": "2024-01-19T10:30:00Z"
}
```

## 🚀 Usage Guide

### Getting Started

1. **Create an Account**
   - Click "Sign Up" on the login page
   - Enter email and password
   - Verify email (if configured)
   - You're ready to go!

2. **Create Your First Task**
   - Navigate to "Tasks" from dashboard
   - Click "Add New Task"
   - Fill in task details:
     - Title (required)
     - Description (optional)
     - Due Date
     - Priority (Low/Medium/High)
   - Click "Create Task"

3. **Manage Tasks**
   - **Edit**: Click edit button on task card
   - **Delete**: Click delete button (with confirmation)
   - **Mark Complete**: Toggle completion status
   - **Filter**: Use sidebar filters to organize tasks

4. **Access Recreation Zone**
   - Click "Recreation" in navigation
   - Select a game from the grid
   - Play and track your scores
   - View statistics on dashboard

### Task Priority Guide

- **🔴 High**: Urgent tasks, deadline critical
- **🟡 Medium**: Important but not urgent
- **🟢 Low**: Nice to have, flexible timeline

## 🔒 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Backend server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/taskdb` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `CORS_ORIGIN` | Frontend URL for CORS | `http://localhost:5173` |

### Frontend (firebaseConfig.js)

| Variable | Description |
|----------|-------------|
| `apiKey` | Firebase API key |
| `authDomain` | Firebase auth domain |
| `projectId` | Firebase project ID |
| `storageBucket` | Firebase storage bucket |
| `messagingSenderId` | Firebase messaging sender ID |
| `appId` | Firebase app ID |

## 📦 Available Scripts

### Backend

```bash
# Start production server
npm start

# Start development server with hot reload (if configured)
npm run dev

# Run tests (if configured)
npm test

# Run linter
npm run lint
```

### Frontend

```bash
# Start development server with hot module replacement
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/Task-Manager-Recreation-App.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Follow existing code style
   - Add tests for new features
   - Update documentation

4. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```

5. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Describe your changes clearly
   - Reference any related issues
   - Request reviewers

### Code Style Guidelines

- Use ES6+ syntax
- Follow React best practices
- Keep components focused and reusable
- Add meaningful comments for complex logic
- Test before submitting

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

### MIT License Summary
- ✅ Commercial use
- ✅ Modification
- ✅ Distribution
- ✅ Private use
- ❌ Liability
- ❌ Warranty

## 🔗 Links

- **Repository**: [TaskFlow Group Project](https://github.com/Swedha-P/TaskFlow-Group-project-Sem3.git)
- **Firebase Console**: [https://console.firebase.google.com/](https://console.firebase.google.com/)
- **MongoDB Atlas**: [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- **Issues & Bugs**: [Report on GitHub](https://github.com/Swedha-P/TaskFlow-Group-project-Sem3/issues)
- **Documentation**: See sections above for detailed guides

## 🐛 Troubleshooting

### Common Issues

#### Backend Connection Error
**Error**: `Failed to connect to MongoDB`
- **Solution**: Verify MONGO_URI in .env, check MongoDB server is running

#### Firebase Authentication Error
**Error**: `Firebase config not found`
- **Solution**: Ensure firebaseConfig.js exists in src/ with valid credentials

#### Port Already in Use
**Error**: `EADDRINUSE: address already in use :::5000`
- **Solution**: Kill process on port 5000 or change PORT in .env

#### CORS Error
**Error**: `Access to XMLHttpRequest blocked by CORS policy`
- **Solution**: Verify CORS_ORIGIN in backend .env matches frontend URL

### Getting Help

- Check the documentation sections above
- Search existing [GitHub Issues](https://github.com/Swedha-P/TaskFlow-Group-project-Sem3/issues)
- Create a new issue with detailed error information

---

**Built with love for better workplace productivity and team engagement** ❤️

Last Updated: January 2025

## 🚀 Usage

1. **Authentication**: Sign up or log in using the Firebase authentication system
2. **Task Management**: Access the dashboard to create, view, update, and delete tasks
3. **Recreation Zone**: Navigate to the games section to play Tic Tac Toe and track your wins
4. **Data Persistence**: All tasks are stored in MongoDB, while recreation statistics are saved in Firestore

## 🔒 Environment Variables

| Variable | Description | Location |
|----------|-------------|-----------|
| `PORT` | Backend server port (default: 5000) | Backend `.env` |
| `MONGO_URI` | MongoDB connection string | Backend `.env` |
| Firebase Config | Authentication & Firestore credentials | Frontend `firebaseConfig.js` |

## 📦 Available Scripts

### Backend
- `npm start` - Run the backend server in production mode
- `npm run dev` - Run the backend server in development mode (if configured)

### Frontend
- `npm run dev` - Start the development server with hot reloading
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally

## 🏗️ Project Structure

```
Task-Manager-Recreation-App/
├── backend/
│   ├── src/
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   ├── firebaseConfig.js
│   └── package.json
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Repository**: [TaskFlow Group Project](https://github.com/Swedha-P/TaskFlow-Group-project-Sem3.git)
- **Issues**: Report bugs and request features
- **Documentation**: Additional setup guides and API documentation

---

**Built with love for better workplace productivity and team engagement**
